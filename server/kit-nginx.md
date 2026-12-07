# `/kit` — le PDF du kit de bienvenue

Depuis le 7 décembre 2026, `www.marenostrum.tech` est servi par Vercel
(workflow « Publication automatique sur Vercel » à chaque push sur `main`),
plus par nginx. Ce fichier ne s'applique que si le vhost CloudPanel redevient
l'hôte du site. Un rewrite Vercel de `/kit` vers Google remplacerait l'écran
de chargement React et ne peut pas forcer `Content-Disposition: inline`.

URL permanente : `https://www.marenostrum.tech/kit` (aussi `/kit.pdf` et `/kit/`).

Le fichier n'est pas dans le dépôt. L'équipe édite le Google Slides
`1yEtGJxK1mLUonSOBfskTX4tEU9S0Tx-4ZbWUhs2I_gI`
(`KIT_SLIDES_ID_DEFAULT` dans `src/lib/kitBienvenue.ts`). Nginx va chercher
l'export PDF au moment de la visite, suit la redirection Google (au plus deux
sauts, uniquement `docs.google.com` et `googleusercontent.com`) et répond avec
le PDF **affiché** dans le navigateur, pas téléchargé :

```
Content-Type: application/pdf
Content-Disposition: inline; filename="Kit-Bienvenue-Club-Mare-Nostrum.pdf"
Cache-Control: public, max-age=300
X-Robots-Tag: noindex, nofollow
```

Le cache navigateur est de 5 minutes : une modification du Slides est visible
tout de suite pour un nouveau visiteur, et au plus 5 minutes pour quelqu'un
qui vient de l'ouvrir. Pas de cache nginx devant Google.

Tant que ce bloc n'est pas en place, la route React `/kit` redirige vers le
même export. Ce repli ne remplace pas le proxy : Google impose alors son
propre `Content-Disposition`, souvent `attachment`.

Hors sitemap. Ne pas ajouter la route à `public/sitemap.xml`.

## 1. Partager le Slides (avant de recharger nginx)

Dans le Slides : Partager → Accès général → **Tous les utilisateurs disposant
du lien** → **Lecteur**.

Vérifier, depuis n'importe quelle machine non connectée au compte :

```bash
curl -sI "https://docs.google.com/presentation/d/1yEtGJxK1mLUonSOBfskTX4tEU9S0Tx-4ZbWUhs2I_gI/export/pdf"
```

- Tant que le fichier est privé : `302` vers `accounts.google.com`. Normal.
  Ne pas activer le bloc nginx dans cet état : `/kit` répondrait 502
  (« Le kit de bienvenue est indisponible pour le moment. ») et le repli
  React ne serait plus atteint, car `location =` passe avant `location /`.
- Une fois public : en suivant les redirections, `200` et un corps qui
  commence par `%PDF`.

```bash
curl -sL -o /tmp/kit-google.pdf -w 'statut:%{http_code} type:%{content_type} sauts:%{num_redirects}\n' \
  "https://docs.google.com/presentation/d/1yEtGJxK1mLUonSOBfskTX4tEU9S0Tx-4ZbWUhs2I_gI/export/pdf"
head -c 5 /tmp/kit-google.pdf; echo
```

Le premier saut observé le 7 décembre 2026, fichier encore privé : `302` vers
la page de connexion, puis `200` HTML. Ce n'est pas le comportement attendu
une fois le lien ouvert.

## 2. Poser le bloc

Uniquement le vhost **www** : `/etc/nginx/sites-enabled/www.marenostrum.tech.conf`,
dans le `server` qui écoute en HTTPS. Pas le vhost `niteo` (autre application),
pas `academie`, pas `hermes`.

```bash
sudo mkdir -p /root/nginx-backups /etc/nginx/snippets
sudo cp /etc/nginx/sites-enabled/www.marenostrum.tech.conf \
  /root/nginx-backups/www.marenostrum.tech.conf.$(date +%F-%H%M)
sudo cp server/kit.conf /etc/nginx/snippets/kit.conf
```

(`server/kit.conf` est le fichier de ce dépôt. Le copier depuis la machine qui
a le dépôt, pas le reconstruire à la main.)

Dans le `server` HTTPS, **avant** `location /` :

```nginx
include /etc/nginx/snippets/kit.conf;
```

`recursive_error_pages on` est dans le snippet, donc au niveau du `server`
qui l'inclut (dans une location, nginx 1.24 l'ignore pour le saut suivant).
Les `error_page` déjà présents dans le vhost peuvent alors s'enchaîner, avec
le plafond nginx de 10. Le `resolver` reste dans la location du proxy.

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 3. Contrôle

```bash
for u in /kit /kit.pdf /kit/; do
  echo "== $u"
  curl -sI "https://www.marenostrum.tech$u" | tr -d '\r' | grep -iE 'HTTP/|content-type|content-disposition|cache-control|x-robots|location'
done
curl -s "https://www.marenostrum.tech/kit" | head -c 5; echo
```

Attendu : `200`, `content-type: application/pdf`,
`content-disposition: inline; filename="Kit-Bienvenue-Club-Mare-Nostrum.pdf"`,
`cache-control: public, max-age=300`, `x-robots-tag: noindex, nofollow`,
corps `%PDF`. Dans un navigateur, le PDF s'affiche (pas de boîte de
téléchargement).

`/kit?` avec une query éventuelle tombe aussi sur `location = /kit`.

## 4. Changer de présentation

1. Modifier `KIT_SLIDES_ID_DEFAULT` dans `src/lib/kitBienvenue.ts`.
2. Modifier l'URL dans `server/kit.conf` (le même identifiant).
3. `npm run build` — `scripts/check-kit-id.mjs` s'arrête si les deux diffèrent.
4. Recopier `kit.conf`, `nginx -t`, `systemctl reload nginx`.
5. Redéployer le site (`./deploy-vps.sh`) pour que le repli React pointe au
   même endroit. Le proxy nginx, lui, n'a pas besoin d'un déploiement du site.

`VITE_KIT_SLIDES_ID` au moment du build remplace l'identifiant **du repli
React seulement**. Le bloc nginx ne lit pas cette variable : ne pas s'en
servir sans éditer `kit.conf`.

## 5. Ce que ce bloc ne fait pas

- Le bouton « Télécharger le kit de bienvenue » de `/bienvenue-club` et la
  pièce jointe du mail d'adhésion pointent encore vers
  `/kit-adherent-club.pdf` (fichier figé). Les basculer vers
  `https://www.marenostrum.tech/kit` seulement après le contrôle du §3 :
  Resend télécharge l'URL pour la joindre au mail. Avant le proxy, il
  récupérerait du HTML ou un 502.
- `niteo.marenostrum.tech/kit` n'est pas ce PDF : ce sous-domaine charge une
  autre application.

## 6. Si le PDF ne s'affiche pas

| Réponse | Lecture |
|---|---|
| 502 et le texte « indisponible » | Fichier encore privé (redirection vers `accounts.google.com`), hôte de redirection refusé, ou plus de deux sauts. |
| 200 mais le navigateur télécharge | `Content-Disposition` n'est pas `inline`. Vérifier que le `include` est bien dans le vhost HTTPS et qu'un autre `add_header` du serveur n'a pas écrasé ceux de la location (nginx n'hérite pas `add_header` dès qu'une location en déclare). |
| 200 HTML (page Google) | Le suivi de redirection n'a pas eu lieu. `nginx -t` puis les logs : `tail /var/log/nginx/error.log`. |

Le jeton d'un export public est dans l'URL `googleusercontent` : nginx ne
rejoue pas le cookie posé par le premier saut. Si un jour le second saut
répond 403, c'est ce cookie qui manque — le bloc actuel ne sait pas le
renvoyer. Dans ce cas, ne pas élargir la liste d'hôtes autorisés.

Tester la logique du fichier sans toucher au serveur :

```bash
bash server/test-kit-nginx.sh
```
