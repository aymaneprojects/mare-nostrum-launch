import { ReactNode } from "react";
import atelierRose from "@/assets/atelier-rose.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import fresque1 from "@/assets/fresque-1.jpg";
import fresqueDoctorant from "@/assets/fresque-doctorant.jpg";
import francophonieScientifique from "@/assets/francophonie-scientifique.jpg";
import ylookProgramme from "@/assets/ylook-programme.jpg";

/* Photos réelles du site, dans l'ordre de rotation de la mosaïque des héros. */
const PHOTOS = [fresqueDoctorant, atelierRose, ylookProgramme, fresque1, formationWorkshop, francophonieScientifique];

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
  /** Visuel (photo, mosaïque) affiché à droite sur grand écran ; sans lui, le rendu est inchangé. */
  visuel?: React.ReactNode;
  /** Grande photo nette affichée sous le texte (Notion, Framer, GitHub) ; ignorée si `visuel` est fourni. */
  fond?: string;
}

/** En-tête des pages intérieures (refonte déc. 2026, façon Linear / Vercel) :
 *  titre aligné à gauche, halo et faisceaux turquoise, entrée en cascade au chargement. */
const PageHero = ({ title, subtitle, ctas, breadcrumbs, meta, align = "left", size = "md", visuel, fond }: PageHeroProps) => {
  const gauche = align === "left";
  const py = size === "sm" ? "pt-14 pb-14 md:pt-24 md:pb-20" : size === "lg" ? "pt-20 pb-20 md:pt-36 md:pb-32" : "pt-16 pb-16 md:pt-28 md:pb-24";
  const etape = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

  return (
    <section className={`relative overflow-hidden -mt-24 md:-mt-28 ${py}`}>
      <div className="mn-fond-heros" aria-hidden="true">
      </div>
      <div className={`mn-cadre relative z-10 pt-24 md:pt-28 ${visuel ? "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16" : ""}`}>
        <div className={`${visuel ? "max-w-2xl" : "max-w-4xl"} ${gauche ? "text-left" : "mx-auto text-center"}`}>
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
        {visuel && <div className="mn-entree mt-10 lg:mt-0" style={etape(2)}>{visuel}</div>}
      </div>
      {fond && !visuel && (
        <div className="mn-cadre relative z-10 mt-12 md:mt-16">
          <MosaiqueHeros premiere={fond} />
        </div>
      )}
    </section>
  );
};

export default PageHero;

/** Visuel photo pour le héros : une photo, ou une mosaïque de 2-3 photos (la première en grand). */
export const HeroPhoto = ({ srcs }: { srcs: string[] }) => (
  <div className={`grid gap-3 ${srcs.length > 1 ? "grid-cols-2" : ""}`} aria-hidden="true">
    {srcs.map((src, i) => (
      <div key={src} data-r="masque" className={`overflow-hidden rounded-2xl ring-1 ring-border ${srcs.length > 1 && i === 0 ? "col-span-2 aspect-[16/10]" : srcs.length === 2 ? "col-span-2 aspect-[21/9]" : srcs.length > 1 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[5/4]"}`}>
        <img src={src} alt="" loading="eager" decoding="async" className="h-full w-full object-cover" />
      </div>
    ))}
  </div>
);

/** Rangée de 3 photos nettes sous le texte du héros (Apple, Airbnb) : la photo de la page d'abord,
 *  puis les deux suivantes de la rotation. Les photos du site sont petites (600-1200 px) :
 *  3 colonnes les gardent nettes, là où une seule photo pleine largeur serait floue. */
export const MosaiqueHeros = ({ premiere }: { premiere: string }) => {
  const i = Math.max(0, PHOTOS.indexOf(premiere));
  const autres = PHOTOS.filter((p) => p !== premiere);
  const suite = [autres[i % autres.length], autres[(i + 1) % autres.length]];
  return (
    <div className="grid gap-3 md:grid-cols-3 md:gap-4" aria-hidden="true">
      {[premiere, ...suite].map((src, n) => (
        <div
          key={src}
          className={`mn-entree overflow-hidden rounded-2xl ring-1 ring-border aspect-[4/3] ${n > 0 ? "hidden md:block" : ""}`}
          style={{ ["--i" as string]: 4 + n } as React.CSSProperties}
        >
          <img src={src} alt="" loading="eager" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:transition-none" />
        </div>
      ))}
    </div>
  );
};
