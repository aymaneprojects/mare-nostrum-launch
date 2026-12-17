import { ReactNode } from "react";
import FondPhoto from "@/components/FondPhoto";

interface PageHeroProps {
  eyebrow?: string;
  /** ReactNode et non string : certains titres portent un mot en couleur ou un retour à la ligne. */
  title: ReactNode;
  subtitle?: ReactNode;
  ctas?: ReactNode;
  /** Fil d'Ariane, affiché au-dessus du titre. */
  breadcrumbs?: ReactNode;
  /** Ligne sous le titre : auteur, date, temps de lecture d'un article. */
  meta?: ReactNode;
  /** « left » pour les articles ; « center » (défaut) pour les pages. */
  align?: "center" | "left";
  size?: "sm" | "md" | "lg";
  /** Photo de fond atténuée derrière le titre (demande d'Aymane, 17 déc.). */
  fond?: string;
}

/** En-tête des pages intérieures (refonte déc. 2026, façon Linear / Vercel) :
 *  titre aligné à gauche, halo et faisceaux turquoise, entrée en cascade au chargement. */
const PageHero = ({ title, subtitle, ctas, breadcrumbs, meta, align = "left", size = "md", fond }: PageHeroProps) => {
  const gauche = align === "left";
  const py = size === "sm" ? "pt-14 pb-14 md:pt-24 md:pb-20" : size === "lg" ? "pt-20 pb-20 md:pt-36 md:pb-32" : "pt-16 pb-16 md:pt-28 md:pb-24";
  const etape = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

  return (
    <section className={`relative overflow-hidden -mt-24 md:-mt-28 ${py}`}>
      {fond && <FondPhoto src={fond} cote="heros" />}
      <div className="mn-cadre relative z-10 pt-24 md:pt-28">
        <div className={`max-w-4xl ${gauche ? "text-left" : "mx-auto text-center"}`}>
          {breadcrumbs && (
            /* Le fil d'Ariane est écrit pour un fond clair : on le recolore ici et on
               neutralise son conteneur centré et ses marges. */
            <div
              className={`mn-entree mb-6 md:mb-8 [&_nav]:p-0 [&_nav]:mx-0 [&_nav]:max-w-none [&_ol]:flex-wrap [&_ol]:text-foreground/60 [&_a:hover]:text-turquoise [&_span]:text-foreground ${
                gauche ? "[&_ol]:justify-start" : "[&_ol]:justify-center"
              }`}
              style={etape(0)}
            >
              {breadcrumbs}
            </div>
          )}
          <h1 className={`mn-titre-heros text-foreground mb-5 md:mb-7 break-words mn-entree ${size === "sm" ? "!text-[clamp(34px,14px+3.6vw,60px)]" : ""}`} style={etape(1)}>
            {title}
          </h1>
          {subtitle && (
            <p className={`mn-chapo mn-entree ${gauche ? "" : "mx-auto"}`} style={etape(2)}>
              {subtitle}
            </p>
          )}
          {meta && <div className="mt-6 text-foreground/75 mn-entree" style={etape(3)}>{meta}</div>}
          {ctas && (
            <div className={`mn-cta-row mt-8 md:mt-10 mn-entree ${gauche ? "" : "mn-cta-row--center"}`} style={etape(3)}>
              {ctas}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
