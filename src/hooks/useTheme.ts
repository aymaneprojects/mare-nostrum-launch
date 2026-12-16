import { useCallback, useSyncExternalStore } from "react";

export type Theme = "clair" | "sombre";

const CLE = "mn-theme";
// Mêmes valeurs que --background (encre / ivoire) : la barre du navigateur suit le thème.
const COULEUR_BARRE: Record<Theme, string> = { sombre: "#0F1733", clair: "#F6F2EA" };

const lire = (): Theme =>
  document.documentElement.dataset.theme === "clair" ? "clair" : "sombre";

function appliquer(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COULEUR_BARRE[theme]);
  window.dispatchEvent(new Event("mn-theme"));
}

const abonner = (cb: () => void) => {
  window.addEventListener("mn-theme", cb);
  // Sans choix mémorisé, le site suit le réglage du système en direct.
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  const suivre = () => {
    try { if (localStorage.getItem(CLE)) return; } catch { /* stockage indisponible */ }
    appliquer(mq.matches ? "clair" : "sombre");
  };
  mq.addEventListener("change", suivre);
  return () => { window.removeEventListener("mn-theme", cb); mq.removeEventListener("change", suivre); };
};

/** Thème courant et bascule. Le choix est mémorisé ; le premier passage suit prefers-color-scheme. */
export function useTheme() {
  const theme = useSyncExternalStore(abonner, lire, () => "sombre" as Theme);
  const basculer = useCallback(() => {
    const suivant: Theme = lire() === "clair" ? "sombre" : "clair";
    try { localStorage.setItem(CLE, suivant); } catch { /* stockage indisponible */ }
    appliquer(suivant);
  }, []);
  return { theme, basculer };
}
