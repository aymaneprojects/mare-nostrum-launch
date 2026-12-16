import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import logoNiteo from "@/assets/niteo/logo-niteo-2026.png";

const CTA_URL = "https://airtable.com/appZ8ykNuUOv89ou0/shrxZTmKppjTEHTjE";

export default function NiteoHeader() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[hsl(var(--mn-ink)/0.72)] backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/">
          <img src={logoNiteo} alt="Niteo" className="h-10 sm:h-14" />
        </Link>
        <div className="flex items-center gap-3 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          <span className="text-foreground/90 text-xs sm:text-sm font-semibold tracking-[0.18em] sm:tracking-[0.3em]">Toulouse</span>
          <span className="hidden sm:inline text-foreground/40">|</span>
          <span className="text-turquoise text-sm font-semibold hidden sm:inline">4ème édition · Coming Soon</span>
        </div>
        <Button asChild size="sm" variant="secondary">
          <Link to="/reservation">
            Réserver ma place
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
