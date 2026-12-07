import { useEffect } from "react";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { kitSlidesExportUrl } from "@/lib/kitBienvenue";

declare global {
  interface Window {
    /** Posé par scripts/prerender.mjs pour capturer cette page sans la quitter. */
    __MN_PRERENDER__?: boolean;
  }
}

/**
 * Pont vers le PDF du kit. Pas d'en-tête ni de pied : la page ne fait
 * qu'ouvrir le document, et le chrome du site ne doit pas clignoter avant.
 * Nginx (server/kit.conf) sert le PDF lui-même une fois le bloc en place ;
 * cette page ne répond que tant que ce bloc n'est pas actif.
 */
const KitBienvenue = () => {
  const url = kitSlidesExportUrl();

  useEffect(() => {
    if (window.__MN_PRERENDER__) return;
    window.location.replace(url);
  }, [url]);

  return (
    <main id="contenu" className="flex min-h-dvh items-center justify-center bg-background px-6 py-16">
      <EnhancedSEOHead
        title="Kit de bienvenue du Club | Mare Nostrum"
        description="Kit de bienvenue du Club Mare Nostrum, au format PDF."
        noindex
        disableAutoEnhancement
      />
      <div className="w-full max-w-md text-center">
        <h1 className="font-editorial italic text-primary">Kit de bienvenue du Club</h1>
        <p className="mt-4 text-muted-foreground">Le document s'ouvre dans le navigateur.</p>
        <p className="mt-6">
          <a
            href={url}
            className="inline-flex min-h-11 items-center justify-center text-primary underline underline-offset-4"
          >
            Ouvrir le PDF
          </a>
        </p>
      </div>
    </main>
  );
};

export default KitBienvenue;
