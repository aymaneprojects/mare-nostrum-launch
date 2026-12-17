/**
 * Photos HD des événements Mare Nostrum (Drive d'Aymane, 16 déc. 2026), 4:3, 1200 px + 640 px.
 * Les anciennes photos du site (600-1200 px) restent importées par les pages ; `photosPour`
 * les remplace ici par trois photos HD du même thème, sans toucher chaque page.
 */
import conference from "@/assets/photos/conference-iseg.jpg";
import conference640 from "@/assets/photos/conference-iseg-640.jpg";
import niteoPitch from "@/assets/photos/niteo-pitch.jpg";
import niteoPitch640 from "@/assets/photos/niteo-pitch-640.jpg";
import niteoAtelier from "@/assets/photos/niteo-atelier.jpg";
import niteoAtelier640 from "@/assets/photos/niteo-atelier-640.jpg";
import atelierTableau from "@/assets/photos/atelier-tableau.jpg";
import atelierTableau640 from "@/assets/photos/atelier-tableau-640.jpg";
import atelierTable from "@/assets/photos/atelier-table.jpg";
import atelierTable640 from "@/assets/photos/atelier-table-640.jpg";
import atelierClub from "@/assets/photos/atelier-club.jpg";
import atelierClub640 from "@/assets/photos/atelier-club-640.jpg";
import salonStand from "@/assets/photos/salon-stand.jpg";
import salonStand640 from "@/assets/photos/salon-stand-640.jpg";
import festival from "@/assets/photos/festival-made-in-31.jpg";
import festival640 from "@/assets/photos/festival-made-in-31-640.jpg";
import festivalFoule from "@/assets/photos/festival-foule.jpg";
import festivalFoule640 from "@/assets/photos/festival-foule-640.jpg";
import networking from "@/assets/photos/networking.jpg";
import networking640 from "@/assets/photos/networking-640.jpg";
import networkingSalle from "@/assets/photos/networking-salle.jpg";
import networkingSalle640 from "@/assets/photos/networking-salle-640.jpg";
import startupChallenge from "@/assets/photos/startup-challenge.jpg";
import startupChallenge640 from "@/assets/photos/startup-challenge-640.jpg";

import atelierRose from "@/assets/atelier-rose.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import fresque1 from "@/assets/fresque-1.jpg";
import fresqueDoctorant from "@/assets/fresque-doctorant.jpg";
import francophonieScientifique from "@/assets/francophonie-scientifique.jpg";
import ylookProgramme from "@/assets/ylook-programme.jpg";
import iscom from "@/assets/iscom-startup-challenge.jpeg";

export type PhotoHD = { src: string; srcSet: string };
const p = (grand: string, petit: string): PhotoHD => ({ src: grand, srcSet: `${petit} 640w, ${grand} 1200w` });

const P = {
  conference: p(conference, conference640),
  niteoPitch: p(niteoPitch, niteoPitch640),
  niteoAtelier: p(niteoAtelier, niteoAtelier640),
  atelierTableau: p(atelierTableau, atelierTableau640),
  atelierTable: p(atelierTable, atelierTable640),
  atelierClub: p(atelierClub, atelierClub640),
  salonStand: p(salonStand, salonStand640),
  festival: p(festival, festival640),
  festivalFoule: p(festivalFoule, festivalFoule640),
  networking: p(networking, networking640),
  networkingSalle: p(networkingSalle, networkingSalle640),
  startupChallenge: p(startupChallenge, startupChallenge640),
};

/** Ancienne photo → trois photos HD du même thème (la première sert seule quand il en faut une). */
const REMPLACE: Record<string, PhotoHD[]> = {
  [fresqueDoctorant]: [P.conference, P.atelierTableau, P.festival],
  [atelierRose]: [P.atelierClub, P.conference, P.startupChallenge],
  [ylookProgramme]: [P.atelierTableau, P.atelierClub, P.conference],
  [fresque1]: [P.niteoPitch, P.niteoAtelier, P.atelierTable],
  [formationWorkshop]: [P.networking, P.salonStand, P.festivalFoule],
  [francophonieScientifique]: [P.festival, P.networkingSalle, P.salonStand],
  [iscom]: [P.startupChallenge, P.niteoPitch, P.festival],
};

export const photosPour = (ancienne: string): PhotoHD[] =>
  REMPLACE[ancienne] ?? [{ src: ancienne, srcSet: "" }];
export const photoPour = (ancienne: string): PhotoHD => photosPour(ancienne)[0];

/** Photo de fond d'un en-tête : jamais la conférence, dont la diapositive écrite
 *  se lirait comme un second titre derrière le vrai. */
export const photoFondHeros = (ancienne: string): PhotoHD => {
  const liste = photosPour(ancienne);
  return liste.find((ph) => ph !== P.conference) ?? liste[0];
};
