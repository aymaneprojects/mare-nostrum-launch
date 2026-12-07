/**
 * Kit de bienvenue du Club — une seule source pour l'identifiant Slides.
 *
 * Le même identifiant est recopié dans `server/kit.conf` (nginx ne lit pas
 * ce fichier). `scripts/check-kit-id.mjs` refuse le build si les deux divergent.
 * Surcharge de build, rare : VITE_KIT_SLIDES_ID (et le bloc nginx doit suivre).
 */

export const KIT_SLIDES_ID_DEFAULT = "1yEtGJxK1mLUonSOBfskTX4tEU9S0Tx-4ZbWUhs2I_gI";

export const KIT_PDF_FILENAME = "Kit-Bienvenue-Club-Mare-Nostrum.pdf";

const ID_VALIDE = /^[A-Za-z0-9_-]{10,}$/;

function idDuKit(): string {
  const depuisEnv = import.meta.env.VITE_KIT_SLIDES_ID;
  if (typeof depuisEnv === "string" && ID_VALIDE.test(depuisEnv.trim())) {
    return depuisEnv.trim();
  }
  return KIT_SLIDES_ID_DEFAULT;
}

export const KIT_SLIDES_ID = idDuKit();

/** Export PDF « à la volée » du Google Slides. Public : « toute personne disposant du lien ». */
export function kitSlidesExportUrl(id: string = KIT_SLIDES_ID): string {
  return `https://docs.google.com/presentation/d/${id}/export/pdf`;
}
