import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Mare Nostrum Button — pill shapes only, brand palette aligned.
 * Texte 600, 15 px (16 px en lg) ; survol 150 ms (fond + lever de 1 px) via .mn-btn.
 * Tailles : sm 44 px mobile / 40 px dès md, default 44, lg 48 ; texte 15 px à 500
 * (gabarit Delos retenu par le propriétaire le 12 octobre 2026).
 * Le libellé peut passer sur deux lignes (interligne serré, tient dans 44 px) :
 * avec whitespace-nowrap, un bouton dans une colonne étroite débordait sur ses
 * propres marges (carte collante des articles, oct. 2026).
 * Refonte déc. 2026 (thème sombre) : UN seul bouton principal, turquoise, comme Vercel ou Linear
 * n'ont qu'une couleur d'action. default et secondary sont donc identiques (turquoise, texte encre).
 * - verre / outline : bouton secondaire (translucide ou filet clair)
 * - ghost    : transparent
 * - destructive: rouge système
 * - link     : underline editorial
 */
const buttonVariants = cva(
  "mn-btn inline-flex items-center justify-center gap-2 text-center leading-tight rounded-lg text-[15px] font-medium active:scale-[0.98] motion-reduce:active:scale-100 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "mn-btn-lift bg-[hsl(var(--mn-turquoise))] text-[hsl(var(--mn-ink))] font-semibold hover:bg-[hsl(var(--mn-turquoise)/0.86)]",
        destructive:
          "mn-btn-lift bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-[hsl(var(--mn-voile)/0.24)] bg-transparent text-foreground hover:bg-[hsl(var(--mn-voile)/0.08)] hover:border-[hsl(var(--mn-voile)/0.4)]",
        secondary:
          "mn-btn-lift bg-[hsl(var(--mn-turquoise))] text-[hsl(var(--mn-ink))] font-semibold hover:bg-[hsl(var(--mn-turquoise)/0.86)]",
        // Verre (Linear, Vercel) : bouton secondaire translucide sur fond sombre.
        verre:
          "bg-[hsl(var(--mn-voile)/0.06)] text-foreground border border-[hsl(var(--mn-voile)/0.14)] hover:bg-[hsl(var(--mn-voile)/0.12)] hover:border-[hsl(var(--mn-voile)/0.28)] backdrop-blur",
        ghost:
          "bg-transparent text-foreground hover:bg-[hsl(var(--mn-voile)/0.06)]",
        link:
          "text-turquoise underline-offset-4 hover:underline text-[15px]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-11 px-4 md:h-9 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
