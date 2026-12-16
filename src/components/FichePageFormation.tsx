import type { ReactNode, ElementType } from "react";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import atelierRose from "@/assets/atelier-rose.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import Breadcrumbs from "@/components/Breadcrumbs";

/** Carte d'une fiche formation : verre sombre, halo qui suit la souris, icône à gauche du titre. */
export const Bloc = ({ title, icon: Icon, children, className = "", vivant = false }: {
  title: string; icon: ElementType; children: ReactNode; className?: string; vivant?: boolean;
}) => (
  <article className={`${vivant ? "mn-panneau mn-bord-vivant" : "mn-bento"} mn-spot group p-6 md:p-8 ${className}`} data-r>
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="mn-titre-carte text-foreground">{title}</h2>
    </div>
    <div className="space-y-3 leading-relaxed text-muted-foreground [&_a]:font-semibold [&_a]:text-turquoise [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:opacity-80">{children}</div>
  </article>
);

/** Repère d'une grille à filets : icône, titre, texte. */
export const Fait = ({ title, icon: Icon, children }: { title: string; icon: ElementType; children: ReactNode }) => (
  <article className="group p-6 md:p-8 transition-colors duration-300 hover:!bg-[hsl(var(--mn-ivory)/0.04)]">
    <Icon className="mb-6 h-6 w-6 text-turquoise transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden="true" />
    <h2 className="mn-titre-carte mb-3 text-foreground">{title}</h2>
    <div className="space-y-3 leading-relaxed text-muted-foreground">{children}</div>
  </article>
);

/** Puce d'une liste d'objectifs : coche turquoise. */
export const Coche = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3 text-foreground/85">
    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-md bg-turquoise/15 text-turquoise"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
    <span>{children}</span>
  </li>
);

interface Props {
  seo: ReactNode;
  annonce?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  cta: ReactNode;
  fil: { label: string; href: string }[];
  /** Trois repères (durée, accès, tarif) en grille à filets sous le héros. */
  faits: ReactNode;
  /** Surtitre et titre de la section « programme ». */
  intro: ReactNode;
  /** Objectifs : la carte mise en avant. */
  objectifs: ReactNode;
  /** Cartes publics / prérequis / formateur. */
  cartes: ReactNode;
  /** Méthodes et évaluation côte à côte. */
  duo: ReactNode;
  preuve?: ReactNode;
  handicap: ReactNode;
  contact: ReactNode;
}

/** Fiche formation commune aux pages du centre de formation (refonte déc. 2026) :
 *  héros → repères à filets → programme (titre collant + carte vivante + cartes) → méthodes
 *  et évaluation → preuve → handicap → appel final à faisceaux. Le texte reste dans chaque page. */
const FichePageFormation = ({ seo, annonce, title, subtitle, cta, fil, faits, intro, objectifs, cartes, duo, preuve, handicap, contact }: Props) => (
  <div className="min-h-dvh flex flex-col bg-background">
    {seo}
    <Header />
    <PageHero
      title={title}
      subtitle={subtitle}
      ctas={cta}
      size="sm"
      visuel={<HeroPhoto srcs={[atelierRose, formationWorkshop]} />}
      breadcrumbs={
        <>
          <Breadcrumbs items={fil} />
          {annonce && <div className="mn-annonce mt-5"><span aria-hidden="true" className="relative ml-2 flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-turquoise opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-turquoise" /></span>{annonce}</div>}
        </>
      }
    />
    <main id="contenu" className="flex-1">
      <section className="relative z-10 pb-4">
        <div className="mn-cadre">
          <div className="mn-grille-filets md:grid-cols-3" data-r>{faits}</div>
        </div>
      </section>

      <section className="mn-section">
        <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">{intro}</div>
          <div className="space-y-4">
            {objectifs}
            <div className="grid items-start gap-4 md:grid-cols-2">{cartes}</div>
          </div>
        </div>
      </section>

      <section className="pb-4 md:pb-8">
        <div className="mn-cadre"><div className="mn-grille-filets md:grid-cols-2" data-r>{duo}</div></div>
      </section>

      {preuve}

      <section className="mn-section-serree">
        <div className="mn-cadre">{handicap}</div>
      </section>

      <section className="relative overflow-hidden mn-section border-t border-border">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "25%" }} />
          <span className="mn-faisceau" style={{ left: "65%" }} />
        </div>
        <div className="mn-cadre relative z-10 text-center [&_p]:mx-auto">{contact}</div>
      </section>
    </main>
    <Footer />
  </div>
);

export default FichePageFormation;
