import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { EVT, track } from "@/lib/analytics";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { emailValide } from "@/lib/safe";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";

const Newsletter = () => {
  const [nom, setNom]             = useState("");
  const [email, setEmail]         = useState("");
  const [projet, setProjet]       = useState("");
  const [telephone, setTelephone] = useState("");
  const [rgpd, setRgpd]           = useState(false);
  const [status, setStatus]       = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg]   = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading" || !nom.trim() || !emailValide(email) || !rgpd) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const { error } = await supabase.functions.invoke("newsletter-signup", {
        body: { nom: nom.trim(), email: email.trim(), projet: projet.trim(), telephone: telephone.trim(), rgpd },
      });
      if (error) throw error;
      track(EVT.generateLead, { form: "newsletter" });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Une erreur est survenue. Réessaie dans quelques instants.");
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="ITER, la lettre Mare Nostrum"
        description="ITER, la lettre de Mare Nostrum pour les entrepreneurs : inscrivez-vous pour recevoir chaque édition par e-mail."
      />


      <main id="contenu" className="grid flex-1 lg:grid-cols-2">

        {/* ── Panneau ITER : faisceaux, logo, citation ── */}
        <div className="relative overflow-hidden px-6 pt-16 pb-12 sm:px-12 lg:flex lg:flex-col lg:justify-center lg:pt-28 lg:pb-20">
          <div className="mn-fond-heros" aria-hidden="true">
            <span className="mn-faisceau" style={{ left: "20%" }} />
            <span className="mn-faisceau" style={{ left: "70%" }} />
          </div>
          <div className="relative z-10 max-w-xl lg:ml-auto lg:pr-8">
            <div className="mn-eyebrow-light mn-entree mb-8" style={{ ["--i" as string]: 0 }}>
              ITER · La lettre Mare Nostrum
            </div>

            <div className="mn-entree mb-10 flex items-center gap-4" style={{ ["--i" as string]: 1 }}>
              <Link to="/" className="shrink-0 rounded-xl"><img src="/logo.jpg" alt="Mare Nostrum" className="h-14 w-14 rounded-xl object-contain bg-ivory p-1" /></Link>
              <div>
                <h1 className="mn-titre-heros !text-[clamp(44px,30px+3vw,72px)] text-foreground">ITER</h1>
                <div className="mn-eyebrow-light mt-1.5">par Mare Nostrum</div>
              </div>
            </div>

            <div className="mn-entree border-l-2 border-turquoise pl-6" style={{ ["--i" as string]: 2 }}>
              <div className="mn-eyebrow-light mb-3.5">
                Phrase d'inspiration
              </div>
              <div className="text-2xl md:text-3xl font-semibold leading-snug tracking-tight text-foreground">
                «&nbsp;Le meilleur moment pour planter un arbre était il y a vingt ans. Le deuxième meilleur moment, c'est maintenant.&nbsp;»
              </div>
              <div className="mt-4 text-sm font-medium text-foreground/70">
                - Proverbe chinois
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center border-t border-border px-6 py-12 sm:px-12 lg:border-l lg:border-t-0 lg:py-28">
        {/* ── Formulaire ── */}
        <div className="w-full max-w-[460px]">

          {status === "success" ? (
            <div className="text-center pt-4 pb-2">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-turquoise/40 bg-turquoise/15">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-turquoise">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="mb-2.5 text-2xl font-bold tracking-tight text-foreground">
                Bienvenue dans l'aventure !
              </div>
              <p className="mb-6 text-[15px] leading-[1.65] text-foreground/70">
                Tu es bien inscrit(e) à <strong className="text-foreground">ITER</strong>. La prochaine étape arrive dans ta boîte mail.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link to="/">
                  Découvrir Mare Nostrum →
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-2">
                <div className="mr-2.5 inline-block h-0.5 w-6 align-middle bg-turquoise" />
                <span className="mn-eyebrow">Inscription</span>
              </div>

              <div className="mt-3.5 mb-2 text-3xl md:text-4xl font-bold tracking-tight leading-tight text-foreground">
                Transforme ton idée utile en entreprise solide.
              </div>
              <p className="mb-7 text-[15px] leading-[1.65] text-foreground/70">
                ITER, c'est la lettre hebdomadaire de Mare Nostrum. Reçois gratuitement des méthodes, des ressources et des outils pratiques pour avancer concrètement.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-5">
                  <Label htmlFor="nom" className="mb-1.5 block text-[13px] font-bold text-foreground">
                    Nom et prénom *
                  </Label>
                  <Input
                    id="nom"
                    type="text"
                    value={nom}
                    onChange={e => setNom(e.target.value)}
                    placeholder="Marie Dupont" required
                  />
                </div>

                <div className="mb-5">
                  <Label htmlFor="email" className="mb-1.5 block text-[13px] font-bold text-foreground">
                    Adresse email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="marie@example.com" required
                  />
                </div>

                <div className="mb-5">
                  <Label htmlFor="projet" className="mb-1.5 block text-[13px] font-bold text-foreground">
                    Nom de ton projet
                  </Label>
                  <Input
                    id="projet"
                    type="text"
                    value={projet}
                    onChange={e => setProjet(e.target.value)}
                    placeholder="Mon projet / Ma startup"
                  />
                </div>

                <div className="mb-5">
                  <Label htmlFor="telephone" className="mb-1.5 block text-[13px] font-bold text-foreground">
                    Numéro de téléphone
                  </Label>
                  <Input
                    id="telephone"
                    type="tel"
                    value={telephone}
                    onChange={e => setTelephone(e.target.value)}
                    placeholder="Numéro de téléphone"
                  />
                </div>

                <div className="mb-6 flex items-start gap-2.5">
                  <Checkbox
                    id="rgpd"
                    aria-labelledby="rgpd-texte"
                    checked={rgpd}
                    onCheckedChange={checked => setRgpd(checked === true)}
                    required
                    className="mt-0.5"
                  />
                  <Label id="rgpd-texte" htmlFor="rgpd" className="cursor-pointer text-[13px] font-normal leading-[1.55] text-foreground/70">
                    J'accepte que mes données soient utilisées par Mare Nostrum pour m'envoyer la newsletter ITER et des informations liées à l'entrepreneuriat. Conformément au RGPD, je peux exercer mes droits à tout moment en écrivant à <span className="font-semibold text-foreground">contact@marenostrum.tech</span>. *
                  </Label>
                </div>

                {errorMsg && (
                  <div className="mb-4 rounded-lg border border-destructive/20 bg-destructive/10 px-3.5 py-3 text-sm text-destructive">
                    {errorMsg}
                  </div>
                )}

                <Button type="submit" size="lg" variant="secondary" className="w-full" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden="true" />
                      Inscription en cours…
                    </>
                  ) : "Rejoindre ITER gratuitement →"}
                </Button>
              </form>
            </>
          )}
        </div>


          <div className="mn-caption mt-10 max-w-[460px] leading-[1.7] text-foreground/60">
            Mare Nostrum · Toulouse · Paris · Casablanca<br />
            <Link to="/confidentialite" className="text-foreground/80 underline hover:text-turquoise">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </main>

      <div className="mn-caption border-t border-border py-4 text-center text-foreground/60">
        © Mare Nostrum 2026 · ITER, la lettre hebdomadaire
      </div>
    </div>
  );
};

export default Newsletter;
