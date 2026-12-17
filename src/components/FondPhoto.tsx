import { photoPour, photoFondHeros } from "@/data/photos";

/**
 * Photo d'arrière-plan atténuée (demande d'Aymane, 16 déc.) : la photo occupe le côté
 * opposé au texte et se fond dans le fond de page par un dégradé, pour ne jamais gêner
 * la lecture. Opacité ~18 % en sombre, ~12 % en clair (voir .mn-fond-photo dans index.css).
 * À placer comme premier enfant d'une section `relative overflow-hidden`.
 */
type Props = {
  src: string;
  /** Côté où la photo est la plus visible ; le texte est de l'autre côté. */
  cote?: "droite" | "gauche" | "plein" | "heros";
  /** Cadrage de la photo (object-position). */
  position?: string;
};

/* Noms écrits en entier : Tailwind ne garde que les classes qu'il lit dans le code. */
const CLASSES = { droite: "mn-fond-photo--droite", gauche: "mn-fond-photo--gauche", plein: "mn-fond-photo--plein", heros: "mn-fond-photo--heros" } as const;

const FondPhoto = ({ src, cote = "droite", position = "center" }: Props) => {
  const ph = cote === "heros" ? photoFondHeros(src) : photoPour(src);
  return (
    <div aria-hidden="true" className={`mn-fond-photo ${CLASSES[cote]}`}>
      <img src={ph.src} srcSet={ph.srcSet || undefined} sizes="100vw" alt=""
        loading={cote === "heros" ? "eager" : "lazy"} decoding="async" style={{ objectPosition: position }} />
    </div>
  );
};

export default FondPhoto;
