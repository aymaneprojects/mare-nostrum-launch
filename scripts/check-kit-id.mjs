/**
 * L'identifiant du Google Slides et le nom du PDF doivent être les mêmes
 * dans l'application et dans le bloc nginx. Un seul des deux modifié, et
 * /kit ne montre plus le fichier que le site promet.
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const ts = await readFile(join(racine, "src/lib/kitBienvenue.ts"), "utf8");
const conf = await readFile(join(racine, "server/kit.conf"), "utf8");

const id = ts.match(/KIT_SLIDES_ID_DEFAULT = "([^"]+)"/)?.[1];
const fichier = ts.match(/KIT_PDF_FILENAME = "([^"]+)"/)?.[1];
const erreurs = [];

if (!id) erreurs.push("KIT_SLIDES_ID_DEFAULT introuvable dans src/lib/kitBienvenue.ts");
if (!fichier) erreurs.push("KIT_PDF_FILENAME introuvable dans src/lib/kitBienvenue.ts");

if (id) {
  const url = `https://docs.google.com/presentation/d/${id}/export/pdf`;
  if (!conf.includes(url)) {
    erreurs.push(`server/kit.conf ne contient pas ${url}`);
  }
}
if (fichier && !conf.includes(`filename=\\"${fichier}\\"`) && !conf.includes(`filename="${fichier}"`)) {
  erreurs.push(`server/kit.conf ne déclare pas le fichier ${fichier}`);
}

if (erreurs.length) {
  console.error(`kit : identifiant incohérent\n  ${erreurs.join("\n  ")}`);
  process.exit(1);
}

console.log(`kit : identifiant ${id} aligné avec server/kit.conf`);
