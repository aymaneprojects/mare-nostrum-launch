import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { kitSlidesExportUrl } from "@/lib/kitBienvenue";

declare global {
  interface Window {
    /** Posé par scripts/prerender.mjs pour capturer cette page sans la quitter. */
    __MN_PRERENDER__?: boolean;
  }
}

/**
 * Pont vers le PDF du kit. Pas d'en-tête ni de pied : on n'affiche qu'un
 * chargement, le temps que le navigateur ouvre le document.
 * Le lien de secours est dans la page, invisible, puis affiché au bout de 4 s
 * sans bouger (classe mn-kit-lien) — y compris si JavaScript ne tourne pas.
 */
const KitBienvenue = () => {
  const url = kitSlidesExportUrl();
  const [lienPret, setLienPret] = useState(false);

  useEffect(() => {
    if (window.__MN_PRERENDER__) return;
    window.location.replace(url);
  }, [url]);

  return (
    <main id="contenu" aria-busy="true" className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background px-6 py-16">
      <div className="mn-fond-heros" aria-hidden="true"><span className="mn-faisceau" style={{ left: "35%" }} /></div>
      <EnhancedSEOHead
        title="Kit de bienvenue du Club | Mare Nostrum"
        description="Kit de bienvenue du Club Mare Nostrum, au format PDF."
        noindex
        disableAutoEnhancement
      />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <span className="flex h-16 items-center rounded-xl bg-ivory px-5"><img src={logo} alt="" className="h-9 w-auto" /></span>
        <span
          className="mt-8 block h-11 w-11 animate-spin rounded-full border-2 border-foreground/15 border-t-turquoise motion-reduce:animate-none"
          aria-hidden="true"
        />
        <p role="status" className="mt-6 text-foreground">
          Chargement du kit de bienvenue…
        </p>
        <a
          href={url}
          className="mn-kit-lien mn-caption mt-8 inline-flex min-h-11 items-center text-foreground/70 hover:text-turquoise underline underline-offset-4"
          aria-hidden={lienPret ? undefined : true}
          tabIndex={lienPret ? undefined : -1}
          onAnimationEnd={() => setLienPret(true)}
        >
          Ouvrir le PDF
        </a>
      </div>
    </main>
  );
};

export default KitBienvenue;
