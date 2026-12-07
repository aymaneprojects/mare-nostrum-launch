#!/usr/bin/env bash
# Vérifie la syntaxe de server/kit.conf et le suivi de redirection sur un
# amont local (nginx ne joint pas Google). Le fichier de production n'est
# pas modifié : la copie de test élargit seulement l'hôte autorisé à 127.0.0.1.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/server/kit.conf"
WORK="$(mktemp -d)"
MOCK_PORT=18992
NGINX_PORT=18991
cleanup() {
  if [[ -f "$WORK/nginx.pid" ]]; then
    nginx -p "$WORK" -c "$WORK/nginx.conf" -s stop >/dev/null 2>&1 || true
  fi
  if [[ -n "${MOCK_PID:-}" ]]; then
    kill "$MOCK_PID" >/dev/null 2>&1 || true
  fi
  rm -rf "$WORK"
}
trap cleanup EXIT

python3 - "$SRC" "$WORK" "$MOCK_PORT" <<'PY'
import sys
src, work, port = sys.argv[1:]
conf = open(src, encoding="utf-8").read()
conf = conf.replace(
    "https://docs.google.com/presentation/d/1yEtGJxK1mLUonSOBfskTX4tEU9S0Tx-4ZbWUhs2I_gI/export/pdf",
    f"http://127.0.0.1:{port}/export",
)
conf = conf.replace(
    'set $kit_origin "https://docs.google.com";',
    f'set $kit_origin "http://127.0.0.1:{port}";',
)
old = r'^https://([A-Za-z0-9-]+\.)*(docs\.google\.com|googleusercontent\.com)(:[0-9]+)?(/|$)'
new = r'^https?://(127\.0\.0\.1(:[0-9]+)?|([A-Za-z0-9-]+\.)*(docs\.google\.com|googleusercontent\.com))(:[0-9]+)?(/|$)'
if old not in conf:
    sys.exit("regex d'hôtes introuvable dans server/kit.conf")
conf = conf.replace(old, new, 1)
open(f"{work}/kit.conf", "w", encoding="utf-8").write(conf)
print("copie de test écrite")
PY

mkdir -p "$WORK/temp/client" "$WORK/temp/proxy" "$WORK/temp/fastcgi" "$WORK/temp/uwsgi" "$WORK/temp/scgi"

temp_paths() {
  cat <<EOF
  client_body_temp_path $WORK/temp/client;
  proxy_temp_path $WORK/temp/proxy;
  fastcgi_temp_path $WORK/temp/fastcgi;
  uwsgi_temp_path $WORK/temp/uwsgi;
  scgi_temp_path $WORK/temp/scgi;
EOF
}

cat >"$WORK/syntax.conf" <<EOF
worker_processes 1;
error_log $WORK/syntax-error.log warn;
pid $WORK/syntax.pid;
events { worker_connections 32; }
http {
$(temp_paths)
  access_log $WORK/syntax-access.log;
  server {
    listen 127.0.0.1:18990;
    server_name localhost;
    include $SRC;
  }
}
EOF

echo "== nginx -t (fichier de production, non modifié)"
nginx -t -p "$WORK" -c "$WORK/syntax.conf"

cat >"$WORK/nginx.conf" <<EOF
worker_processes 1;
error_log $WORK/error.log info;
pid $WORK/nginx.pid;
events { worker_connections 64; }
http {
$(temp_paths)
  access_log $WORK/access.log;
  server {
    listen 127.0.0.1:${NGINX_PORT};
    server_name localhost;
    include $WORK/kit.conf;
  }
}
EOF

echo "== nginx -t (copie qui pointe vers l'amont local)"
nginx -t -p "$WORK" -c "$WORK/nginx.conf"

python3 - "$MOCK_PORT" <<'PY' &
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

port = int(sys.argv[1])
PDF = b"%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n"

class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def handle(self):
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError):
            pass

    def _send(self, code, headers, body=b""):
        self.send_response(code)
        for k, v in headers:
            self.send_header(k, v)
        if body and "Content-Length" not in dict(headers):
            self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD" and body:
            self.wfile.write(body)

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        pdf_headers = [
            ("Content-Type", "application/octet-stream"),
            ("Content-Disposition", 'attachment; filename="Deck.pdf"'),
            ("Cache-Control", "no-store"),
            ("Set-Cookie", "SECRET=1; Path=/"),
            ("Content-Length", str(len(PDF))),
        ]
        if path == "/file.pdf":
            self._send(200, pdf_headers, PDF)
        elif path == "/export":
            self._send(307, [
                ("Location", f"http://127.0.0.1:{port}/file.pdf"),
                ("Content-Type", "application/binary"),
                ("Content-Disposition", 'attachment; filename="secret.pdf"'),
                ("Set-Cookie", "SECRET=1; Path=/"),
                ("Cache-Control", "no-store"),
                ("Content-Length", "0"),
            ])
        elif path == "/direct":
            self._send(200, pdf_headers, PDF)
        elif path == "/login":
            self._send(302, [
                ("Location", "https://accounts.google.com/ServiceLogin?service=wise"),
                ("Content-Type", "text/html"),
                ("Content-Length", "0"),
            ])
        elif path == "/two":
            self._send(307, [
                ("Location", f"http://127.0.0.1:{port}/mid"),
                ("Content-Length", "0"),
            ])
        elif path == "/mid":
            self._send(307, [
                ("Location", f"http://127.0.0.1:{port}/file.pdf"),
                ("Content-Length", "0"),
            ])
        elif path == "/rel":
            self._send(307, [("Location", "/file.pdf"), ("Content-Length", "0")])
        elif path == "/loop":
            self._send(307, [
                ("Location", f"http://127.0.0.1:{port}/loop"),
                ("Content-Length", "0"),
            ])
        elif path == "/evil":
            # 127.0.0.1 est autorisé seulement dans la copie de test (l'amont local).
            # Cet hôte-ci doit rester refusé par la même expression.
            self._send(302, [
                ("Location", "https://evil.example/secret"),
                ("Content-Length", "0"),
            ])
        else:
            self._send(404, [("Content-Type", "text/plain"), ("Content-Length", "0")])

    def log_message(self, fmt, *args):
        sys.stderr.write("mock " + (fmt % args) + "\n")

ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
PY
MOCK_PID=$!
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -sf -o /dev/null "http://127.0.0.1:${MOCK_PORT}/direct"; then
    break
  fi
  sleep 0.1
done

nginx -p "$WORK" -c "$WORK/nginx.conf"
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -sf -o /dev/null "http://127.0.0.1:${NGINX_PORT}/kit"; then
    break
  fi
  sleep 0.1
done

fail=0
check() {
  local name="$1" path="$2" code="$3" upstream="$4"
  python3 - "$WORK/kit.conf" "$upstream" "$MOCK_PORT" <<'PY'
import pathlib, re, sys
conf, upstream, port = sys.argv[1:]
file = pathlib.Path(conf)
text = file.read_text()
new, n = re.subn(
    r'set \$kit_target "http://127\.0\.0\.1:\d+[^"]*";',
    f'set $kit_target "http://127.0.0.1:{port}{upstream}";',
    text,
    count=1,
)
if n != 1:
    sys.exit(f"cible amont introuvable dans la copie de test ({n})")
file.write_text(new)
PY
  nginx -p "$WORK" -c "$WORK/nginx.conf" -s reload
  sleep 0.15
  local headers body
  headers="$(mktemp)"
  body="$(mktemp)"
  local got
  got="$(curl -sD "$headers" -o "$body" -w '%{http_code}' "http://127.0.0.1:${NGINX_PORT}${path}")"
  python3 - "$name" "$code" "$got" "$headers" "$body" <<'PY'
import sys
name, expect, got, headers, body = sys.argv[1:]
text = open(headers, encoding="utf-8", errors="replace").read().replace("\r", "")
raw = open(body, "rb").read()
lines = [l for l in text.split("\n") if l.lower().startswith((
    "http/", "content-type:", "content-disposition:", "cache-control:",
    "x-robots-tag:", "set-cookie:", "location:",
))]
ok = got == expect
problems = []
if not ok:
    problems.append(f"statut {got} au lieu de {expect}")
low = text.lower()
if expect == "200":
    if not raw.startswith(b"%PDF"):
        problems.append(f"corps {raw[:20]!r}")
    if 'content-disposition: inline; filename="kit-bienvenue-club-mare-nostrum.pdf"' not in low:
        problems.append("Content-Disposition inline manquant")
    if "attachment" in low:
        problems.append("attachment encore présent")
    if "content-type: application/pdf" not in low:
        problems.append("Content-Type application/pdf manquant")
    if low.count("content-type:") != 1:
        problems.append(f"Content-Type compte {low.count('content-type:')}")
    if "max-age=300" not in low:
        problems.append("cache 5 min manquant")
    if "noindex" not in low:
        problems.append("noindex manquant")
    if "set-cookie:" in low:
        problems.append("cookie amont transmis")
    if "octet-stream" in low or "application/binary" in low:
        problems.append("type amont non remplacé")
else:
    if b"indisponible" not in raw:
        problems.append(f"corps 502 inattendu {raw[:80]!r}")
    if "content-disposition:" in low:
        problems.append("502 habillé en pièce jointe")
    if "application/pdf" in low:
        problems.append("502 étiqueté PDF")
if problems:
    print(f"ÉCHEC {name}")
    print("\n".join(lines))
    for p in problems:
        print(" -", p)
    sys.exit(1)
print(f"ok {name} ({got})")
for l in lines:
    print("  ", l)
PY
}

# L'amont par défaut de la copie est /export (un 307). On le remet entre les cas
# qui le changent : check() réécrit le fichier, donc l'ordre compte.
check "307 puis PDF /kit" /kit 200 /export || fail=1
check "307 puis PDF /kit.pdf" /kit.pdf 200 /export || fail=1
check "307 puis PDF /kit/" /kit/ 200 /export || fail=1
check "query ignorée" "/kit?suivi=1" 200 /export || fail=1
check "200 direct sans redirection" /kit 200 /direct || fail=1
check "deux sauts 307" /kit 200 /two || fail=1
check "location relative" /kit 200 /rel || fail=1
check "login Google refusé" /kit 502 /login || fail=1
check "boucle coupée" /kit 502 /loop || fail=1
check "hôte étranger refusé" /kit 502 /evil || fail=1

if [[ "$fail" != 0 ]]; then
  echo "---- error.log ----"
  cat "$WORK/error.log" || true
  exit 1
fi
echo "tous les cas nginx sont passés"
