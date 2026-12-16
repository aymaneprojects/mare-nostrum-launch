import { ReactNode } from "react";
import { Mail } from "lucide-react";
import FondPhoto from "@/components/FondPhoto";
import fresqueDoctorant from "@/assets/fresque-doctorant.jpg";

export interface Fiche { title: string; children: ReactNode; }

interface FicheFormationProps {
  eyebrow: string;
  titre: string;
  /** Cartes mises en avant (durée, tarif…), en grille bento. */
  vedettes: Fiche[];
  /** Le reste de la fiche, en lignes à filets : titre à gauche, texte à droite. */
  lignes: Fiche[];
}

const corps = "text-muted-foreground leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:font-semibold [&_a]:text-turquoise [&_a]:underline [&_a]:underline-offset-4";

/** Fiche formation des pages Mastermind : bento pour l'essentiel, lignes à filets pour le détail. */
const FicheFormation = ({ eyebrow, titre, vedettes, lignes }: FicheFormationProps) => (
  <section className="mn-section pt-8 md:pt-12">
    <div className="mn-cadre">
      <h2 className="max-w-3xl mb-10 text-base font-semibold text-muted-foreground md:mb-12 md:text-lg" data-r>{titre}</h2>

      <div className="grid gap-4 md:grid-cols-6 mb-4 md:mb-6">
        {vedettes.map((v, i) => (
          <article
            key={v.title}
            className={`mn-spot p-6 md:p-8 ${i === 0 ? "mn-bord-vivant md:col-span-4 rounded-[18px]" : i === 1 ? "mn-bento md:col-span-2" : "mn-bento md:col-span-6"}`}
            data-r
          >
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground mb-4">{v.title}</h3>
            <div className={corps}>{v.children}</div>
          </article>
        ))}
      </div>

      <div className="mn-panneau overflow-hidden" data-r>
        {lignes.map((l) => (
          <article key={l.title} className="group grid gap-3 border-b border-border p-6 last:border-b-0 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10 md:p-8 transition-colors hover:bg-foreground/[0.03]">
            <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-turquoise">{l.title}</h3>
            <div className={corps}>{l.children}</div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const ContactFiche = ({ bouton }: { bouton: ReactNode }) => (
  <section className="mn-section relative overflow-hidden border-t border-border">
    <FondPhoto src={fresqueDoctorant} cote="plein" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 20% 0%, hsl(var(--mn-turquoise) / 0.14), transparent 55%)" }} />
    <div className="mn-cadre relative grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
      <div>
        <h2 className="mn-titre-section text-foreground mb-6" data-r>Demander la fiche formation détaillée</h2>
        <p className="mn-chapo" data-r>Julienne MUKABUCYANA, directrice du centre de formation</p>
      </div>
      <div className="mn-bord-vivant mn-spot rounded-[18px] p-6 md:p-8" data-r>
        <a href="mailto:education@marenostrum.tech" className="group mb-7 flex min-h-11 items-center gap-3 font-semibold text-foreground transition-colors hover:text-turquoise">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform group-hover:scale-110"><Mail className="h-5 w-5" aria-hidden="true" /></span>
          <span className="break-words">education@marenostrum.tech · réponse sous 48 h</span>
        </a>
        <div className="[&_a]:w-full sm:[&_a]:w-auto">{bouton}</div>
      </div>
    </div>
  </section>
);

export default FicheFormation;
