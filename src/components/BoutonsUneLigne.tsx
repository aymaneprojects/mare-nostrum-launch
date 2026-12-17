import { useEffect } from "react";

/**
 * Un libellé de bouton ne passe jamais à la ligne (conseil « buttons on one line »).
 * Si le libellé dépasse la place disponible, sa taille baisse juste assez (13 px au plus petit).
 * Seul un libellé qui ne tient toujours pas passe sur deux lignes équilibrées (.mn-btn-2l).
 * Aucun texte modifié.
 */
const MIN = 13;

const deborde = (b: HTMLElement) => b.scrollWidth > b.clientWidth + 1;

const ajuster = (b: HTMLElement) => {
  b.style.fontSize = "";
  b.style.paddingInline = "";
  b.classList.remove("mn-btn-2l");
  if (!b.clientWidth) return;
  // Contenu centré : le débordement ne se mesure que calé à gauche.
  b.style.justifyContent = "flex-start";
  if (deborde(b)) {
    const cs = getComputedStyle(b);
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    let fs = parseFloat(cs.fontSize);
    for (let i = 0; i < 3 && deborde(b) && fs > MIN; i++) {
      fs = Math.max(MIN, Math.floor(fs * ((b.clientWidth - pad) / (b.scrollWidth - pad)) * 10) / 10);
      b.style.fontSize = `${fs}px`;
    }
    if (deborde(b)) b.style.paddingInline = "16px";
    if (deborde(b)) {
      b.style.fontSize = "";
      b.style.paddingInline = "";
      b.classList.add("mn-btn-2l");
    }
  }
  b.style.justifyContent = "";
};

const BoutonsUneLigne = () => {
  useEffect(() => {
    let prevu = 0;
    const tout = () => {
      cancelAnimationFrame(prevu);
      prevu = requestAnimationFrame(() => document.querySelectorAll<HTMLElement>(".mn-btn").forEach(ajuster));
    };
    const obs = new MutationObserver((liste) => {
      if (liste.some((m) => [...m.addedNodes].some((n) => n instanceof HTMLElement && !n.matches(".mn-onde-bouton, .mn-onde-ecran")))) tout();
    });
    obs.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", tout, { passive: true });
    document.fonts?.ready.then(tout);
    tout();
    return () => {
      obs.disconnect();
      window.removeEventListener("resize", tout);
      cancelAnimationFrame(prevu);
    };
  }, []);
  return null;
};

export default BoutonsUneLigne;
