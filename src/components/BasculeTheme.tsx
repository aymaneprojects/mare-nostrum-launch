import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

/** Bouton soleil / lune : zone de 44 px, libellé selon l'action (pas selon l'état). */
const BasculeTheme = ({ className = "" }: { className?: string }) => {
  const { theme, basculer } = useTheme();
  const versClair = theme === "sombre";
  const Icone = versClair ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={versClair ? "Passer en thème clair" : "Passer en thème sombre"}
      className={`mn-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-foreground/75 hover:bg-muted hover:text-foreground active:scale-90 motion-reduce:active:scale-100 ${className}`}
    >
      <Icone className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
};

export default BasculeTheme;
