import { useEffect } from "react";

/**
 * Retour visuel au clic, partout (Stripe, Linear, Material) :
 * - onde dans le bouton touché (.mn-btn), partie du point d'appui ;
 * - petit cercle qui s'ouvre et s'efface à l'endroit du clic, sur tout l'écran.
 * Rien en « mouvement réduit ». Aucun texte, aucune mise en page touchée.
 */
const EffetsClic = () => {
  useEffect(() => {
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
    const auClic = (e: PointerEvent) => {
      if (reduit.matches || e.button !== 0) return;
      const cible = e.target instanceof Element ? e.target : null;

      const ecran = document.createElement("span");
      ecran.className = "mn-onde-ecran";
      ecran.style.left = `${e.clientX}px`;
      ecran.style.top = `${e.clientY}px`;
      document.body.appendChild(ecran);
      ecran.addEventListener("animationend", () => ecran.remove(), { once: true });

      const bouton = cible?.closest<HTMLElement>(".mn-btn");
      if (!bouton || bouton.matches(":disabled")) return;
      const r = bouton.getBoundingClientRect();
      const taille = Math.max(r.width, r.height) * 2;
      const onde = document.createElement("span");
      onde.className = "mn-onde-bouton";
      onde.style.width = onde.style.height = `${taille}px`;
      onde.style.left = `${e.clientX - r.left - taille / 2}px`;
      onde.style.top = `${e.clientY - r.top - taille / 2}px`;
      bouton.appendChild(onde);
      onde.addEventListener("animationend", () => onde.remove(), { once: true });
    };
    document.addEventListener("pointerdown", auClic, { passive: true });
    return () => document.removeEventListener("pointerdown", auClic);
  }, []);
  return null;
};

export default EffetsClic;
