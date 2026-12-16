import { useEffect, useState } from "react";
import { Clock, Brain, Target, Flame } from "lucide-react";

function ClubCounter() {
  const [count, setCount]         = useState<number | null>(null);
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    // Import à la demande : le client Supabase (177 Ko) ne pèse plus sur le script d'entrée.
    import("@/integrations/supabase/client")
      .then(({ supabase }) => supabase.functions.invoke("get-club-count"))
      .then(({ data }) => { if (data?.count != null) setCount(data.count); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (count === null) return;
    if (count === 0) { setDisplayed(0); return; }
    let start = 0;
    const step = Math.ceil(count / 40);
    const id = window.setInterval(() => {
      start += step;
      if (start >= count) { setDisplayed(count); clearInterval(id); }
      else setDisplayed(start);
    }, 30);
    return () => clearInterval(id);
  }, [count]);

  if (count === null) return null;

  return (
    <p className="mt-6 md:mt-0 md:text-right text-sm font-medium text-accent md:max-w-[220px] flex-none">
      Aujourd'hui, le Club compte <span className="text-lg font-bold tabular-nums">{displayed}</span> entrepreneur{displayed > 1 ? "s" : ""} actif{displayed > 1 ? "s" : ""}
    </p>
  );
}

/** Diagnostic (ce qui freine les entrepreneurs), partagé entre /club et l'accueil. Texte inchangé.
 *  Mise en scène façon Linear : titre à gauche, quatre cases séparées par des filets,
 *  puis la réponse dans un panneau à bordure vivante. */
const FREINS = [
  { Icon: Clock, ton: "turquoise", titre: "Tu manques de temps", texte: "Ton agenda ne reflète plus tes vrais objectifs ? Tu travailles 60 heures par semaine, mais ton chiffre d'affaires ne bouge pas ? Tu sens que ton énergie ne se transforme pas en résultats concrets ?" },
  { Icon: Brain, ton: "ocre", titre: "Tu décides seul(e)", texte: "Tu prends toutes les décisions stratégiques seul(e) ? Tu doutes, tu tournes en rond, tu n'as personne pour challenger ou clarifier tes choix stratégiques ? Tu es en stress permanent ?" },
  { Icon: Target, ton: "turquoise", titre: "Tu ne sais plus par quoi commencer", texte: "Ton offre manque de structure, ta prospection stagne ? Tu as du mal à prioriser tes actions ? Tu confonds urgence et importance ?" },
  { Icon: Flame, ton: "ocre", titre: "Tu t'épuises sans résultat", texte: "Tu n'as pas le temps de faire de la veille ou du réseau ? Chaque journée se termine avec la sensation de n'avoir rien fait d'utile ?" },
];

const PainPoints = () => (
  <section className="mn-section" aria-label="Problèmes courants des entrepreneurs">
    <div className="mn-cadre">
      <div className="mn-eyebrow-turquoise mb-4" data-r>Le diagnostic</div>
      <h2 className="mn-titre-section text-foreground max-w-4xl mb-12 md:mb-16" data-r>
        Ce qui freine 90% des entrepreneurs (et comment en sortir)
      </h2>

      <div className="mn-grille-filets md:grid-cols-2">
        {FREINS.map(({ Icon, ton, titre, texte }) => (
          <div key={titre} className="mn-spot group p-7 md:p-10" data-r>
            <span className={`mb-8 flex h-11 w-11 items-center justify-center rounded-xl ${ton === "ocre" ? "bg-ocre/15 text-ocre ring-ocre/30" : "bg-turquoise/10 text-turquoise ring-turquoise/25"} ring-1 transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mn-titre-carte mb-3 text-foreground">{titre}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{texte}</p>
          </div>
        ))}
      </div>

      <div className="mn-bord-vivant mt-6 rounded-[20px] p-8 md:p-12 md:flex md:items-center md:justify-between md:gap-12" data-r>
        <div>
          <p className="mn-titre-carte text-foreground">
            Bonne nouvelle : tu n'es pas seul.
          </p>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Le Club Mare Nostrum est là pour t'aider à passer TES caps et à renforcer la performance de ton modèle économique.
          </p>
        </div>
        <ClubCounter />
      </div>
    </div>
  </section>
);

export default PainPoints;
