import { useEffect, useRef, useState } from "react";
import { emailValide } from "@/lib/safe";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { supabase } from "@/integrations/supabase/client";
import { EVT, track } from "@/lib/analytics";

// ─── questions ────────────────────────────────────────────────
// Chaque choix = score interne 1–4 (A=1, B=2, C=3, D=4)
const QUESTIONS = [
  {
    key: "equipe",
    eyebrow: "Équipe",
    question: "Vous portez ce projet seul·e ou avec d'autres personnes ?",
    choices: [
      { label: "Tout·e seul·e, c'est moi qui fais tout pour l'instant", score: 1 },
      { label: "À plusieurs, mais on n'a pas vraiment réparti qui fait quoi", score: 2 },
      { label: "Une équipe en place, chacun·e sait ce qu'il a à faire", score: 3 },
      { label: "Une équipe complète, on couvre tous les sujets et ça tourne bien", score: 4 },
    ],
  },
  {
    key: "marche",
    eyebrow: "Vos clients",
    question: "Vous savez vraiment qui sont vos clients et combien ils sont ?",
    choices: [
      { label: "Pas encore, c'est surtout une intuition", score: 1 },
      { label: "J'en ai parlé autour de moi mais rien de plus poussé", score: 2 },
      { label: "J'ai une bonne idée des clients possibles et de leurs besoins", score: 3 },
      { label: "J'ai chiffré combien ils sont et identifié leurs profils précis", score: 4 },
    ],
  },
  {
    key: "offre",
    eyebrow: "Votre différence",
    question: "Si quelqu'un voulait copier votre projet demain, ce serait facile ?",
    choices: [
      { label: "Honnêtement, je n'ai pas trop regardé ce que font les autres", score: 1 },
      { label: "Mon offre ressemble à ce qui existe déjà", score: 2 },
      { label: "J'ai un petit truc en plus que mes clients ont remarqué", score: 3 },
      { label: "Très difficile : ce que je fais est unique et reconnu", score: 4 },
    ],
  },
  {
    key: "financier",
    eyebrow: "Vos chiffres",
    question: "Vous savez combien votre projet va coûter et rapporter cette année ?",
    choices: [
      { label: "Pas du tout, j'avance sans chiffres", score: 1 },
      { label: "Une idée approximative, mais rien d'écrit", score: 2 },
      { label: "J'ai posé un budget avec mes hypothèses", score: 3 },
      { label: "Je sais quand je serai rentable et combien de temps ma trésorerie tient", score: 4 },
    ],
  },
  {
    key: "bm",
    eyebrow: "Vos revenus",
    question: "Vous savez comment vous allez gagner de l'argent, et ça marche déjà ?",
    choices: [
      { label: "Je n'ai pas encore vraiment réfléchi à comment je gagnerai ma vie", score: 1 },
      { label: "J'ai une idée, mais je n'ai pas encore vendu", score: 2 },
      { label: "J'ai déjà fait mes premières ventes et j'ajuste au fur et à mesure", score: 3 },
      { label: "Je vends régulièrement, et ça progresse bien", score: 4 },
    ],
  },
  {
    key: "strategie",
    eyebrow: "Vos priorités",
    question: "Vous savez quoi faire en priorité dans les 6 prochains mois ?",
    choices: [
      { label: "Non, j'avance au feeling", score: 1 },
      { label: "J'ai des idées en tête, mais rien d'écrit", score: 2 },
      { label: "J'ai un plan, mais tout me semble urgent en même temps", score: 3 },
      { label: "J'ai 2 ou 3 priorités claires et je sais comment les atteindre", score: 4 },
    ],
  },
  {
    key: "esg",
    eyebrow: "Votre impact",
    question: "Votre projet a-t-il un impact positif sur la société ou l'environnement ?",
    choices: [
      { label: "Pour l'instant, ce n'est pas mon sujet", score: 1 },
      { label: "J'y pense, mais ce n'est pas concret", score: 2 },
      { label: "Oui, c'est un vrai sujet pour moi et ça se voit dans mon projet", score: 3 },
      { label: "Mon impact est mesuré et c'est au cœur de ce que je fais", score: 4 },
    ],
  },
  {
    key: "pitch",
    eyebrow: "Votre pitch",
    question: "Vous arrivez à expliquer votre projet simplement, en 2 minutes ?",
    choices: [
      { label: "J'ai encore du mal à être clair·e quand on me demande", score: 1 },
      { label: "Je l'explique, mais on ne comprend pas toujours du premier coup", score: 2 },
      { label: "Mon pitch est rodé, les gens accrochent vite", score: 3 },
      { label: "Je convaincs presque à chaque fois, et j'ai un support qui suit", score: 4 },
    ],
  },
];

const MAX_SCORE = QUESTIONS.length * 4; // 32

const clubReco = (score: number) => {
  const pct = score / MAX_SCORE;
  if (pct < 0.45) return {
    tier: "Premium", price: "30 €/mois", href: "/club#offres",
    label: "Votre projet est en construction.",
    desc: "Le Club Premium vous apporte le réseau, les ressources et les fondations pour avancer avec les bons repères dès le départ.",
    color: "from-primary to-primary/80",
  };
  return {
    tier: "Individualisé", price: "90 €/mois", href: "/club#offres",
    label: "Votre projet prend forme.",
    desc: "Le Club Individualisé vous aide à structurer votre croissance, affiner votre offre et accélérer votre développement avec un collectif sélectionné.",
    color: "from-primary to-accent/80",
  };
};

// ─── progress bar ──────────────────────────────────────────────
function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden">
      <div
        className="h-full bg-turquoise rounded-full shadow-[0_0_12px_hsl(var(--mn-turquoise)/0.7)] transition-all duration-500 ease-out"
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
  );
}

// ─── main ──────────────────────────────────────────────────────
const Diagnostic = () => {
  // step: -1=cover, 0–7=questions, 8=email capture, 9=results
  const [step, setStep]     = useState(-1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [nom, setNom]       = useState("");
  const [email, setEmail]   = useState("");
  const [projet, setProjet] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone]     = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const totalScore = Object.values(answers).reduce((s, v) => s + v, 0);
  const reco = clubReco(totalScore);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectAnswer = (key: string, score: number) => {
    setAnswers(a => ({ ...a, [key]: score }));
    // auto-advance après 350 ms ; un 2e clic dans l'intervalle annule le 1er (pas de question sautée)
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStep(s => Math.min(s + 1, 8));
    }, 350);
  };
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const submit = async () => {
    if (submitting || !nom.trim() || !emailValide(email)) return;
    setSubmitting(true);
    setErrMsg("");
    try {
      const scores: Record<string, number> = {};
      const comments: Record<string, string> = {};
      QUESTIONS.forEach(q => { scores[q.key] = answers[q.key] ?? 0; });

      const { error } = await supabase.functions.invoke("send-diagnostic", {
        body: { nom, email, projet, scores, comments, remarques: "", noteGlobale: 0, totalScore },
      });
      if (error) throw error;
      track(EVT.generateLead, { form: "diagnostic" });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrMsg("Une erreur est survenue. Réessaie dans quelques instants.");
    } finally {
      setSubmitting(false);
    }
  };

  const q = step >= 0 && step < QUESTIONS.length ? QUESTIONS[step] : null;

  return (
    <div className="min-h-dvh bg-background">
      <EnhancedSEOHead
        title="Diagnostic projet gratuit - Club Mare Nostrum"
        description="8 étapes simples pour faire le point sur votre projet en 3 minutes. À la fin, votre rapport personnalisé et l'offre Club faite pour vous."
      />
      <Header />
      <main id="contenu" className="flex-1">

      <div className="min-h-[calc(100vh-80px)] flex flex-col">

        {/* ── cover ─────────────────────────────────────────── */}
        {step === -1 && (
          <section className="relative flex-1 flex items-center py-16 md:py-24 overflow-hidden -mt-24 pt-32 md:-mt-28 md:pt-36">
            <div className="mn-fond-heros" aria-hidden="true">
              <span className="mn-faisceau" style={{ left: "15%" }} />
              <span className="mn-faisceau" style={{ left: "55%" }} />
            </div>
            <div className="mn-cadre relative z-10">
              <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div className="max-w-3xl">
                <div className="mn-annonce mn-entree mb-8" style={{ ["--i" as string]: 0 }}>
                  <span aria-hidden="true" className="relative ml-2 flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-turquoise opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-turquoise" /></span>
                  Diagnostic projet · Club Mare Nostrum
                </div>
                <h1 className="mn-titre-heros text-foreground mb-6 md:mb-8 break-words mn-entree" style={{ ["--i" as string]: 1 }}>
                  Où en est vraiment votre projet ?
                </h1>
                <p className="mn-chapo mn-entree mb-10" style={{ ["--i" as string]: 2 }}>
                  8 étapes simples pour faire le point sur votre projet : votre équipe, vos clients, vos chiffres, vos priorités. À la fin, on vous envoie votre rapport personnalisé et on vous indique l'offre Club faite pour vous.
                </p>
                <div className="mn-cta-row mn-entree" style={{ ["--i" as string]: 3 }}>
                  <Button onClick={() => setStep(0)} size="lg" variant="secondary" className="w-full sm:w-auto">
                    Démarrer mon diagnostic <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                <p className="text-muted-foreground text-sm mt-5 mn-entree" style={{ ["--i" as string]: 4 }}>3 minutes · 100% gratuit · Diagnostic détaillé envoyé par email</p>

              </div>
              <div aria-hidden="true" className="mn-panneau mn-bord-vivant mn-entree overflow-hidden" style={{ ["--i" as string]: 3 }}>
                <div className="flex items-center justify-between border-b border-border px-5 py-3 text-sm font-semibold">
                  <span className="text-muted-foreground">Étape 1 / {QUESTIONS.length}</span>
                  <span className="text-turquoise">{QUESTIONS[0].eyebrow}</span>
                </div>
                <div className="p-5 md:p-6">
                  <div className="mb-5 flex gap-1.5">
                    {QUESTIONS.map((qq, i) => <span key={qq.key} className={`h-1.5 flex-1 rounded-full ${i === 0 ? "bg-turquoise" : "bg-foreground/15"}`} />)}
                  </div>
                  <p className="mb-5 text-lg font-bold leading-snug tracking-tight text-foreground">{QUESTIONS[0].question}</p>
                  <div className="space-y-2">
                    {QUESTIONS[0].choices.map((c, i) => (
                      <div key={c.label} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm ${i === 2 ? "border-turquoise bg-turquoise/10 text-foreground" : "border-border bg-foreground/[0.03] text-foreground/80"}`}>
                        <span className={`flex h-6 w-6 flex-none items-center justify-center rounded-md text-xs font-bold ${i === 2 ? "bg-turquoise text-nuit" : "bg-foreground/10 text-muted-foreground"}`}>{["A", "B", "C", "D"][i]}</span>
                        <span className="leading-snug">{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <ul className="mn-grille-filets grid-cols-3 !rounded-none !border-x-0 !border-b-0">
                  {[["135+", "experts"], ["12", "pays"], ["95%", "satisfaction"]].map(([n, l]) => (
                    <li key={l} className="p-4 text-center">
                      <div className="mn-chiffre !text-[clamp(24px,18px+1.4vw,34px)] mb-1">{n}</div>
                      <div className="text-sm text-muted-foreground">{l}</div>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </div>
          </section>
        )}

        {/* ── questions ─────────────────────────────────────── */}
        {q && (
          <section className="relative flex-1 flex items-center overflow-hidden py-12 md:py-20 -mt-24 pt-32 md:-mt-28 md:pt-36">
            <div className="mn-fond-heros" aria-hidden="true" />
            <div className="mn-cadre relative z-10 w-full">
              <div key={step} className="max-w-2xl mx-auto mn-panneau p-5 sm:p-8 md:p-10 mn-entree">

                {/* header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-muted-foreground">
                    Étape {step + 1} / {QUESTIONS.length}
                  </span>
                  <span className="text-sm font-semibold text-turquoise">{q.eyebrow}</span>
                </div>
                <ProgressBar current={step + 1} total={QUESTIONS.length} />

                {/* question */}
                <h2 className="mn-titre-section !text-[clamp(26px,20px+1.6vw,38px)] text-foreground mt-8 mb-8">
                  {q.question}
                </h2>

                {/* choices */}
                <div className="space-y-3">
                  {q.choices.map((c, i) => {
                    const selected = answers[q.key] === c.score;
                    const letter = ["A", "B", "C", "D"][i];
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectAnswer(q.key, c.score)}
                        className={`w-full min-h-14 text-left flex items-center gap-4 rounded-xl border px-4 sm:px-5 py-4 cursor-pointer group transition-all duration-200 active:scale-[0.99] motion-reduce:active:scale-100
                          ${selected
                            ? "border-turquoise bg-turquoise/10 shadow-[0_0_0_1px_hsl(var(--mn-turquoise)),0_12px_40px_-16px_hsl(var(--mn-turquoise)/0.6)]"
                            : "border-border bg-foreground/[0.03] hover:border-turquoise/50 hover:bg-foreground/[0.06] hover:-translate-y-0.5"
                          }`}
                      >
                        <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors
                          ${selected ? "bg-turquoise text-nuit" : "bg-foreground/10 text-muted-foreground group-hover:bg-turquoise/15 group-hover:text-turquoise"}`}>
                          {letter}
                        </span>
                        <span className={`text-[15px] leading-snug ${selected ? "text-foreground font-semibold" : "text-foreground/90"}`}>
                          {c.label}
                        </span>
                        {selected && <CheckCircle2 className="h-5 w-5 text-turquoise ml-auto flex-shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>

                {/* back */}
                {step > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(s => s - 1)}
                    className="mt-6 min-h-11 text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Étape précédente
                  </Button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── email capture ──────────────────────────────────── */}
        {step === QUESTIONS.length && !done && (
          <section className="relative flex-1 flex items-center overflow-hidden py-12 md:py-20 -mt-24 pt-32 md:-mt-28 md:pt-36">
            <div className="mn-fond-heros" aria-hidden="true" />
            <div className="mn-cadre relative z-10 w-full">
              <div className="max-w-md mx-auto mn-entree">
                <div className="mn-bord-vivant rounded-[20px] p-6 md:p-8">

                  {/* score teaser */}
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-turquoise/10 border border-turquoise/30 mx-auto mb-6">
                    <span className="mn-chiffre !text-3xl">{totalScore}</span>
                  </div>
                  <h2 className="mn-titre-section !text-[clamp(26px,22px+1vw,34px)] text-foreground text-center mb-2">
                    Bravo, c'est terminé !
                  </h2>
                  <p className="text-muted-foreground text-sm text-center mb-8 leading-relaxed">
                    Plus qu'à laisser vos coordonnées et on vous envoie tout de suite votre rapport complet : votre score sur chaque sujet, ce qui est solide, ce qu'il faut renforcer, et l'offre Club faite pour vous.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="nom" className="text-sm font-semibold text-muted-foreground">Prénom et nom *</Label>
                      <Input id="nom" value={nom} onChange={e => setNom(e.target.value)} placeholder="Votre nom complet" className="mt-1.5" autoFocus />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold text-muted-foreground">Email *</Label>
                      <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.com" className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="projet" className="text-sm font-semibold text-muted-foreground">Votre projet <span className="normal-case font-normal">(optionnel)</span></Label>
                      <Input id="projet" value={projet} onChange={e => setProjet(e.target.value)} placeholder="Nom de votre entreprise / projet" className="mt-1.5" />
                    </div>
                  </div>

                  {errMsg && (
                    <div className="mt-4 px-4 py-3 bg-destructive/10 border border-destructive/30 text-destructive-foreground text-sm rounded-lg">
                      {errMsg}
                    </div>
                  )}

                  <Button
                    onClick={submit}
                    disabled={!nom.trim() || !email.trim() || submitting}
                    className="w-full mt-6"
                    size="lg"
                  >
                    {submitting ? "Envoi en cours…" : (
                      <>Voir mes résultats <ArrowRight className="ml-2 h-5 w-5" /></>
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground/60 text-center mt-3">
                    Vos données restent confidentielles. Aucun spam.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── résultats ──────────────────────────────────────── */}
        {done && (
          <section className="relative flex-1 overflow-hidden py-12 md:py-20 -mt-24 pt-32 md:-mt-28 md:pt-36">
            <div className="mn-fond-heros" aria-hidden="true" />
            <div className="mn-cadre relative z-10">
              <div className="max-w-lg mx-auto mn-entree">

                {/* score header */}
                <div className="mn-panneau p-6 md:p-8 text-center mb-6">
                  <div className="text-muted-foreground text-sm font-semibold mb-3">Votre score</div>
                  <div className="mn-chiffre mb-1">
                    {totalScore}<span className="text-3xl font-normal text-muted-foreground">/{MAX_SCORE}</span>
                  </div>
                  <div className="text-foreground/85 text-sm mt-3">{reco.label}</div>
                </div>

                {/* récap par axe */}
                <div className="mn-panneau overflow-hidden mb-6">
                  {QUESTIONS.map((q, i) => {
                    const s = answers[q.key] ?? 0;
                    const choice = q.choices.find(c => c.score === s);
                    return (
                      <div key={q.key} className={`flex items-center gap-4 px-5 py-3.5 ${i < QUESTIONS.length - 1 ? "border-b border-border" : ""}`}>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-muted-foreground mb-0.5">{q.eyebrow}</div>
                          <div className="text-sm text-foreground line-clamp-2">{choice?.label ?? "-"}</div>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          {[1,2,3,4].map(v => (
                            <div key={v} className={`w-2 h-2 rounded-full ${v <= s ? "bg-turquoise" : "bg-foreground/15"}`} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* recommandation */}
                <div className="mn-bord-vivant mn-spot rounded-[18px] p-6 mb-4">
                  <div className="mn-eyebrow-turquoise mb-2">Recommandation</div>
                  <div className="text-xl font-bold tracking-tight text-foreground mb-2">
                    Club {reco.tier} · {reco.price}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{reco.desc}</p>
                  <Button asChild size="lg" variant="secondary" className="w-full">
                    <Link to={reco.href}>
                      Rejoindre le Club {reco.tier} <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Un récap complet a été envoyé à {email} ·{" "}
                  <Link to="/" className="underline hover:text-foreground transition-colors">Retour au site</Link>
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      </main>
      <Footer />
    </div>
  );
};

export default Diagnostic;
