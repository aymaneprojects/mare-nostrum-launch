import FondPhoto from "@/components/FondPhoto";
/** Chiffres clés du Club, partagés entre /club et l'accueil. Texte inchangé.
 *  Mise en scène façon Stripe : chiffres géants en dégradé qui défilent, légende dessous. */
const CHIFFRES = [
  { valeur: "50%", legende: "des entrepreneurs accompagnés se rémunèrent correctement dans les 2 ans après la création" },
  { valeur: "3", legende: "contacts qualifiés en moyenne dès le premier mois d'adhésion" },
  { valeur: "93%", legende: "des membres se disent \"très satisfaits ou satisfaits\" de leur expérience" },
  { valeur: "90%", legende: "déclarent gagner du temps, de la clarté et de la sérénité après chaque session" },
];

const ImpactStats = ({ fond }: { fond?: string }) => (
  <section className="mn-section !py-16 md:!py-32 overflow-hidden">
    {fond && <FondPhoto src={fond} cote="droite" />}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 60% at 15% 40%, hsl(var(--mn-turquoise) / 0.07), transparent 70%)" }} />
    <div className="mn-cadre relative">
      <h2 className="mn-titre-section text-foreground max-w-4xl mb-12 md:mb-20" data-r>
        Résultats concrets de l'accompagnement entrepreneur Mare Nostrum
      </h2>

      <div className="mn-grille-filets sm:grid-cols-2 lg:grid-cols-4">
        {CHIFFRES.map(({ valeur, legende }) => (
          <div key={valeur + legende} className="mn-spot p-7 md:p-9" data-r>
            <div className="mn-chiffre mb-5" data-compte>{valeur}</div>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{legende}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactStats;
