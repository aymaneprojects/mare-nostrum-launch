import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import "./index.css";

// Après une mise en ligne, un onglet resté ouvert réclame encore les anciens fichiers
// (supprimés, 404) et la page « bug ». On recharge alors UNE seule fois pour récupérer
// la nouvelle version ; le marqueur évite toute boucle si le problème est ailleurs.
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  try {
    const cle = "mn-rechargement-version";
    const dernier = Number(sessionStorage.getItem(cle) || 0);
    if (Date.now() - dernier < 30_000) return;
    sessionStorage.setItem(cle, String(Date.now()));
  } catch {
    // stockage indisponible : un seul rechargement par chargement de page
    if ((window as unknown as { __mnReload?: boolean }).__mnReload) return;
    (window as unknown as { __mnReload?: boolean }).__mnReload = true;
  }
  window.location.reload();
});

// Niteo vit désormais dans le site principal (/niteo). L'ancien sous-domaine renvoie vers www,
// en gardant le sous-chemin et les paramètres (ex. session_id au retour de Stripe : la
// confirmation se fait côté serveur à partir de ce seul identifiant, le domaine n'importe pas).
if (window.location.hostname === "niteo.marenostrum.tech") {
  const { pathname, search, hash } = window.location;
  const sousChemin = /^\/(reservation|evaluation)\/?$/.exec(pathname);
  window.location.replace(`https://www.marenostrum.tech/niteo${sousChemin ? `/${sousChemin[1]}` : ""}${search}${hash}`);
} else {
  createRoot(document.getElementById("root")!).render(<ErrorBoundary><App /></ErrorBoundary>);
}
