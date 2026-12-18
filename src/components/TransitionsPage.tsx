import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Fondu entre les pages (View Transitions, comme les sites Apple ou Vercel).
 * Un clic sur un lien interne gèle l'image de la page actuelle ; la nouvelle page
 * se construit derrière (le routeur garde l'ancienne tant que la suivante charge,
 * voir v7_startTransition dans App.tsx), puis les deux se croisent en 200 ms.
 * Navigateurs sans View Transitions : rien ne change, le fondu .mn-page reste.
 */
type DocVT = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

const TransitionsPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const finir = useRef<(() => void) | null>(null);

  // La nouvelle page est affichée : remise en haut (pendant une transition le
  // scrollTo de ScrollToTop ne prend pas), puis on libère le fondu.
  useLayoutEffect(() => {
    const f = finir.current;
    if (!f) return;
    finir.current = null;
    const enHaut = () => { if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior }); };
    // Pas de requestAnimationFrame ici : pendant la transition le navigateur ne
    // dessine plus d'images, il attendrait jusqu'à abandonner.
    enHaut();
    f();
  }, [pathname]);

  useEffect(() => {
    const doc = document as DocVT;
    if (!doc.startViewTransition) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const auClic = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (/\.(pdf|vcf|svg|png|jpe?g|xml|txt)$/i.test(url.pathname)) return;

      e.preventDefault();
      const cible = url.pathname + url.search + url.hash;
      doc.startViewTransition!(
        () =>
          new Promise<void>((resolve) => {
            finir.current = resolve;
            navigate(cible);
            // Filet : ne jamais geler l'écran plus de 3 s si la page tarde.
            setTimeout(() => { if (finir.current === resolve) { finir.current = null; resolve(); } }, 3000);
          }),
      );
    };
    document.addEventListener("click", auClic, true);
    return () => document.removeEventListener("click", auClic, true);
  }, [navigate]);

  return null;
};

export default TransitionsPage;
