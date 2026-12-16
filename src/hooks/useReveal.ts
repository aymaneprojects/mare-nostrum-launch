import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Apparitions au défilement, pour tout le site, sans composant à importer.
 *
 * - `data-r` sur un élément : il monte et apparaît quand il entre à l'écran.
 *   Variantes : `data-r="masque"` (image qui s'ouvre), `data-r="echelle"` (se pose).
 *   Les frères qui portent `data-r` arrivent en cascade (80 ms d'écart).
 * - `data-compte` sur un élément dont le texte commence par un nombre (« 100+ »,
 *   « 93% ») : le nombre défile jusqu'à sa valeur ; le texte final est inchangé.
 *
 * Le masquage n'existe que si ce script tourne (classe `mn-anim` sur <html>) et
 * jamais avec « réduire les animations » : sans script, tout reste visible.
 */
const reduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function compter(el: HTMLElement) {
  const texte = el.textContent ?? "";
  const m = texte.match(/^(\D*)(\d(?:[\d\s.,]*\d)?)(.*)$/s);
  if (!m) return;
  const cible = Number(m[2].replace(/[\s.,]/g, ""));
  // Une année (« Depuis 2023 ») ne défile pas : seuls les volumes comptent.
  if (!Number.isFinite(cible) || cible === 0 || (cible >= 1900 && cible <= 2100)) return;
  const debut = performance.now();
  const duree = 1400;
  const pas = (t: number) => {
    const p = Math.min(1, (t - debut) / duree);
    const v = Math.round(cible * (1 - Math.pow(1 - p, 4)));
    el.textContent = p < 1 ? `${m[1]}${v}${m[3]}` : texte;
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (reduit() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("mn-anim");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          io.unobserve(el);
          el.querySelectorAll<HTMLElement>("[data-compte]").forEach(compter);
          if (el.hasAttribute("data-compte")) compter(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const brancher = (racine: ParentNode) => {
      racine.querySelectorAll<HTMLElement>("[data-r]:not([data-vu])").forEach((el) => {
        el.setAttribute("data-vu", "");
        const freres = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-r")) : [];
        el.style.setProperty("--i", String(Math.min(freres.indexOf(el), 8)));
        io.observe(el);
      });
    };

    brancher(document);
    // Contenu chargé après coup (articles, listes) : branché dès qu'il arrive.
    const mo = new MutationObserver(() => brancher(document));
    mo.observe(document.body, { childList: true, subtree: true });
    // Filet : rien ne doit rester caché si l'observateur rate un élément.
    const secours = window.setTimeout(() => {
      document.querySelectorAll("[data-r]:not([data-in])").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-in", "");
      });
    }, 1500);

    return () => { io.disconnect(); mo.disconnect(); clearTimeout(secours); };
  }, [pathname]);
}
