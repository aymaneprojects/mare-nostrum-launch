import { useRef } from "react";

/**
 * Anti-robot sans service extérieur ni case à cocher :
 * - un champ piège invisible pour un humain, que les robots remplissent ;
 * - un délai minimal entre l'affichage du formulaire et l'envoi (un robot envoie aussitôt).
 * Un envoi suspect est ignoré sans message (le robot ne doit pas savoir qu'il est repéré).
 */
const DELAI_MIN_MS = 1500;

export function useAntiRobot() {
  const ouvertA = useRef(Date.now());
  const piege = useRef<HTMLInputElement>(null);

  const estRobot = () =>
    Boolean(piege.current?.value) || Date.now() - ouvertA.current < DELAI_MIN_MS;

  const champPiege = (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <input ref={piege} type="text" name="mn_adresse_complementaire" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );

  return { estRobot, champPiege };
}
