import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailValide } from "@/lib/safe";

const Unsubscribed = () => {
  const [email, setEmail]   = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "notfound">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading" || !emailValide(email)) return;

    setStatus("loading");

    try {
      const { error, data } = await supabase.functions.invoke("newsletter-unsubscribe", {
        body: { email: email.trim() },
      });

      if (error) throw error;
      if ((data as any)?.error === "email introuvable") {
        setStatus("notfound");
      } else {
        setStatus("success");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden px-4 py-8">
      <div className="mn-fond-heros" aria-hidden="true"><span className="mn-faisceau" style={{ left: "30%" }} /></div>

      <div className="mn-panneau mn-entree relative z-10 w-full max-w-[520px] overflow-hidden backdrop-blur">

        {/* ── Header ── */}
        <div className="border-b border-border px-6 py-7 sm:px-10">
          <div className="flex items-center gap-3.5">
            <img src="/logo.jpg" alt="Mare Nostrum" className="h-10 w-10 rounded-lg object-contain bg-ivory p-0.5" />
            <div>
              <div className="text-[28px] font-bold leading-none tracking-tight text-foreground">ITER</div>
              <div className="mn-eyebrow-light mt-1.5">par Mare Nostrum</div>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="px-6 pt-11 pb-10 text-center sm:px-10">

          {/* icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-turquoise/40 bg-turquoise/15">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-turquoise">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </div>

          <div className="mb-4 text-[26px] font-bold tracking-tight leading-tight text-foreground">
            Se désabonner d'ITER
          </div>

          <p className="mb-8 text-[15px] leading-[1.7] text-foreground/70">
            Saisis ton adresse email pour confirmer ton désabonnement.
          </p>

          {status === "success" ? (
            <div className="text-center py-2">
              <div className="mb-2.5 text-xl font-bold text-foreground">
                C'est noté.
              </div>
              <p className="mb-7 text-[15px] leading-[1.7] text-foreground/70">
                Tu ne recevras plus nos emails. Si l'envie revient - la porte est toujours ouverte.
              </p>

              {/* proof strip */}
              <div className="mn-panneau mb-6 px-6 py-5">
                <div className="mn-eyebrow mb-3">
                  Ce que tu rates
                </div>
                <div className="flex justify-around gap-2">
                  {[["12", "étapes actionnables"], ["70+", "entrepreneurs actifs"], ["100%", "gratuit"]].map(([num, label]) => (
                    <div key={label} className="flex-1">
                      <div className="text-[22px] font-bold leading-none text-foreground">{num}</div>
                      <div className="mn-caption mt-1 leading-[1.4] text-foreground/70">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <Button asChild size="lg" variant="secondary" className="mb-3.5 w-full">
                <Link to="/iter">
                  Me réinscrire à ITER →
                </Link>
              </Button>

              <Button asChild size="lg" variant="verre" className="w-full">
                <Link to="/">
                  Retour sur le site
                </Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="text-left">
              <div className="mb-5">
                <Label htmlFor="email" className="mb-1.5 block text-xs font-bold text-foreground">
                  Adresse email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="marie@example.com"
                  required
                />
              </div>

              {status === "notfound" && (
                <div className="mb-4 rounded-lg border border-ocre/30 bg-ocre/10 px-3.5 py-3 text-sm text-foreground">
                  Aucun compte trouvé pour cette adresse email.
                </div>
              )}

              {status === "error" && (
                <div className="mb-4 rounded-lg border border-destructive/20 bg-destructive/10 px-3.5 py-3 text-sm text-destructive">
                  Une erreur est survenue. Réessaie dans quelques instants.
                </div>
              )}

              <Button type="submit" size="lg" variant="secondary" className="mb-3.5 w-full" disabled={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    Traitement en cours…
                  </>
                ) : "Confirmer le désabonnement"}
              </Button>

              <Button asChild size="lg" variant="verre" className="w-full">
                <Link to="/">
                  Retour sur le site
                </Link>
              </Button>
            </form>
          )}
        </div>

        <div className="border-t border-border px-6 py-5 text-center sm:px-10">
          <div className="mn-caption leading-[1.7] text-foreground/60">
            Mare Nostrum · Toulouse · Paris · Casablanca
          </div>
        </div>
      </div>

      <div className="mn-caption relative z-10 mt-4 text-foreground/60">
        © Mare Nostrum 2026 · ITER, la lettre hebdomadaire
      </div>
    </div>
  );
};

export default Unsubscribed;
