import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FondPhoto from "@/components/FondPhoto";
import photoFond from "@/assets/atelier-rose.jpg";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
    <Header />
    <main id="contenu" className="relative flex min-h-[70dvh] items-center justify-center overflow-hidden bg-background px-4 py-16">
      <SEOHead 
        title="Page non trouvée - Mare Nostrum"
        description="La page que vous recherchez n'existe pas"
        noindex={true}
      />
      <FondPhoto src={photoFond} cote="plein" />
      <div className="mn-fond-heros" aria-hidden="true">
        <span className="mn-faisceau" style={{ left: "20%" }} />
        <span className="mn-faisceau" style={{ left: "60%" }} />
      </div>
      <div className="mn-panneau mn-bord-vivant mn-entree relative z-10 w-full max-w-xl px-8 py-14 text-center md:px-14 md:py-20">
        <h1 className="mn-chiffre mb-4 !text-[clamp(96px,60px+12vw,176px)]">404</h1>
        <p className="mb-10 text-xl text-muted-foreground">Oops! Page not found</p>
        <Button asChild size="lg" className="w-full sm:w-auto">
          <Link to="/">Return to Home</Link>
        </Button>
      </div>
    </main>
    <Footer />
    </>
  );
};

export default NotFound;
