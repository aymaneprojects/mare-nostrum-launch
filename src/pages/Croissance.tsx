import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Award, Zap, MessageSquare, Calendar, FileText, CheckCircle2, ArrowRight, Info, Lock } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import photoFresqueDoctorant from "@/assets/fresque-doctorant.jpg";
import PainPoints from "@/components/PainPoints";
import ImpactStats from "@/components/ImpactStats";
import TestimonialCard from "@/components/TestimonialCard";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import ClubOnboarding, { type Offer, type PaidOffer } from "@/components/ClubOnboarding";
import { supabase } from "@/integrations/supabase/client";
import atelierRose from "@/assets/atelier-rose.jpg";
import photoFormation from "@/assets/formation-workshop.jpg";
import fondAppelClub from "@/assets/ylook-programme.jpg";
import FondPhoto from "@/components/FondPhoto";

type LocationType = "france" | "congo_brazzaville";


interface OfferFeature {
  label: string;
  tooltip: string;
}

const InfoBulle = ({ feature }: { feature: OfferFeature }) => (
  <Popover>
    <PopoverTrigger asChild>
      <button
        type="button"
        className="relative inline-flex items-center justify-center w-4 h-4 rounded-full text-foreground/60 hover:text-turquoise active:scale-90 transition-all flex-shrink-0 after:absolute after:-inset-3.5 after:content-['']"
        aria-label={`En savoir plus : ${feature.label}`}
      >
        <Info className="h-3.5 w-3.5" />
      </button>
    </PopoverTrigger>
    <PopoverContent side="top" className="max-w-xs text-sm z-[100]">
      {feature.tooltip}
    </PopoverContent>
  </Popover>
);

const FeatureWithTooltip = ({ feature }: { feature: OfferFeature }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-turquoise flex-shrink-0 mt-0.5" />
    <span className="text-sm text-foreground/90 flex items-center gap-1.5 flex-wrap">
      {feature.label}
      <InfoBulle feature={feature} />
    </span>
  </li>
);

const FeatureWithTooltipLight = FeatureWithTooltip;

export const MONTHLY = {
  france:            { communaute: 30,    groupe: 90    },
  congo_brazzaville: { communaute: 10000, groupe: 30000 },
};
export const ANNUAL = {
  france:            { communaute: 288,    groupe: 864    },
  congo_brazzaville: { communaute: 100000, groupe: 300000 },
};

const Croissance = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [selectedLocation, setSelectedLocation] = useState<LocationType>("france");
  const [selectedBilling, setSelectedBilling] = useState<"monthly" | "annual">("monthly");
  const [onboardingOffer, setOnboardingOffer] = useState<Offer | null>(null);
  const [restoredCheckout, setRestoredCheckout] = useState<{ prenom: string; email: string } | null>(null);

  // Devise déduite du fuseau horaire du navigateur : aucune requête réseau, donc
  // aucun transfert de données avant consentement, et surtout pas de prix affiché
  // en euros qui bascule sous les yeux du visiteur une seconde plus tard.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("session_id")) return; // le retour de Stripe prend la main
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
      if (zone.startsWith("Africa/") || zone === "Indian/Antananarivo" || zone === "Indian/Comoro") {
        setSelectedLocation("congo_brazzaville");
      }
    } catch {
      /* fuseau indisponible : on reste sur la zone par défaut */
    }
  }, []);

  // Restore onboarding after Stripe redirect (3DS / redirect-based payment)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (!sessionId) return;

    window.history.replaceState({}, "", window.location.pathname);

    supabase.functions.invoke("get-checkout-session", { body: { sessionId } })
      .then(({ data, error }) => {
        if (error || !data?.paid) {
          toast({
            variant: "destructive",
            title: "Paiement non confirmé",
            description: "Nous n'avons pas pu confirmer votre paiement. Contactez l'équipe Mare Nostrum.",
          });
          return;
        }
        setSelectedLocation((data.location as LocationType) || "france");
        setSelectedBilling(data.billing as "monthly" | "annual" || "monthly");
        setOnboardingOffer((data.offer as Offer) || null);
        setRestoredCheckout({ prenom: data.prenom || "", email: data.email || "" });
      })
      .catch(() => {
        toast({
          variant: "destructive",
          title: "Paiement non confirmé",
          description: "Nous n'avons pas pu confirmer votre paiement. Contactez l'équipe Mare Nostrum.",
        });
      });
  }, [toast]);

  const openOnboarding = (offer: Offer) => setOnboardingOffer(offer);

  const getPrice = (offer: PaidOffer) => {
    if (selectedLocation === "france") {
      const amount = selectedBilling === "monthly" ? MONTHLY.france[offer] : ANNUAL.france[offer];
      return `${amount}€`;
    }
    const amount = selectedBilling === "monthly"
      ? MONTHLY.congo_brazzaville[offer]
      : ANNUAL.congo_brazzaville[offer];
    return `${amount.toLocaleString("fr-FR")} XOF`;
  };

  const getPricePeriod = () => selectedBilling === "monthly" ? "/mois" : "/an";

  type PriceDetail = { equiv: string; badge: string; saving: string | null };
  const getPriceDetail = (offer: PaidOffer): PriceDetail | null => {
    if (selectedBilling === "monthly") return null;
    if (selectedLocation === "france") {
      const m = MONTHLY.france[offer];
      return {
        equiv: `soit ${Math.round(m * 0.8)}€/mois`,
        badge: "-20%",
        saving: `Économisez ${Math.round(m * 12 * 0.2)}€/an`,
      };
    }
    return {
      equiv: "10 mois facturés · 12 mois d'accès",
      badge: "2 mois offerts",
      saving: null,
    };
  };

  const communauteFeatures: OfferFeature[] = [
    {
      label: "Accès au Club International",
      tooltip: "Rencontre des nouveaux partenaires dans notre communauté d'entrepreneurs francophones de valeur, et des nouvelles opportunités"
    },
    {
      label: "Veille mutualisée entrepreneuriat",
      tooltip: "Reçois chaque mois une sélection à jour des meilleures opportunités sur l'entrepreneuriat et l'innovation, parmi des milliers de sources de données spécialisées"
    },
    {
      label: "Rencontre en ligne",
      tooltip: "Participe à une session de networking animée pour élargir ton réseau avec humour et bienveillance"
    },
    {
      label: "Opportunités privilégiées",
      tooltip: "Sois informé des tarifs préférentiels aux événements, des opportunités de nos partenaires et des possibilités de collaboration avec Mare Nostrum"
    },
    {
      label: "Accès à l'Académie en ligne",
      tooltip: "Développe tes compétences et tes soft skills entrepreneuriales : plus de 30 heures de formation sur les fondamentaux du business"
    }
  ];

  const premiumFeatures: OfferFeature[] = [
    {
      label: "Tout le pack Freemium +",
      tooltip: "Retrouve tout ce qui est inclus dans l'offre Freemium : le Club international, la veille mutualisée et la rencontre en ligne"
    },
    {
      label: "Avantages négociés auprès de nos partenaires",
      tooltip: "Sois informé des tarifs préférentiels aux événements, des opportunités de nos partenaires et des possibilités de collaboration avec Mare Nostrum"
    },
    {
      label: "Accès à l'Académie en ligne de l'incubateur",
      tooltip: "Développe tes compétences et tes soft skills entrepreneuriales : plus de 30 heures de formation sur les fondamentaux du business"
    }
  ];

  const groupeFeatures: OfferFeature[] = [
    {
      label: "Tout le pack Premium +",
      tooltip: "Découvre tous les avantages dans l'offre Premium"
    },
    {
      label: "Intégration dans un Cercle",
      tooltip: "Rejoins un petit groupe soudé d'entrepreneurs aux profils complémentaires qui s'entraident"
    },
    {
      label: "Mises en relation partenaires & réseaux",
      tooltip: "Bénéficie de mises en relation directes avec des partenaires de Mare Nostrum à votre demande (plus de 100 partenaires clés dans l'écosystème)"
    },
    {
      label: "1 micro-mentorat (session de tutorat personnalisé)",
      tooltip: "Profite d'une visio individualisée, chaque mois, avec un accompagnateur pendant 20 minutes qui vous permets de débloquer une problématique clé"
    }
  ];

  // Offre freemium : accès au club, veille, rencontre en ligne (retranscription
  // « Priorités commerciales - Temps Forts »). Libellés et infobulles repris de
  // l'offre Premium, sans réécriture.
  const freemiumFeatures: OfferFeature[] = communauteFeatures.slice(0, 3);

  const croissanceSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Club Entrepreneur Mare Nostrum - Accompagnement Startup Toulouse & Afrique",
      "url": "https://www.marenostrum.tech/club",
      "description": "Club d'accompagnement pour entrepreneurs francophones à impact. Mentorat, réseau, IA, formation. Accès gratuit (freemium) et 2 offres payantes dès 30€/mois. 93% de satisfaction, 50% se rémunèrent en 2 ans.",
      "provider": {
        "@type": "Organization",
        "name": "Mare Nostrum",
        "url": "https://www.marenostrum.tech",
        "logo": "https://www.marenostrum.tech/favicon.png",
        "sameAs": [
          "https://www.marenostrum.tech",
          "https://www.linkedin.com/company/mare-nostrum-entrepreneuriat"
        ],
        "address": [
          { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressRegion": "Occitanie", "postalCode": "31000", "addressCountry": "FR" },
          { "@type": "PostalAddress", "addressLocality": "Paris", "addressCountry": "FR" },
          { "@type": "PostalAddress", "addressLocality": "Casablanca", "addressCountry": "MA" }
        ]
      },
      "serviceType": "Accompagnement Entrepreneurial",
      "category": "Conseil en Entrepreneuriat à Impact",
      "areaServed": [
        { "@type": "Country", "name": "France" },
        { "@type": "Country", "name": "Maroc" },
        { "@type": "Country", "name": "Tunisie" },
        { "@type": "Country", "name": "Sénégal" },
        { "@type": "Country", "name": "Côte d'Ivoire" },
        { "@type": "City", "name": "Toulouse" },
        { "@type": "City", "name": "Paris" },
        { "@type": "City", "name": "Casablanca" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Offres Club Entrepreneur Mare Nostrum",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Freemium",
            "description": "Accès gratuit au club international d'entrepreneurs francophones, veille mutualisée et rencontre en ligne. Sans paiement.",
            "price": "0",
            "priceCurrency": "EUR",
            "priceSpecification": { "@type": "UnitPriceSpecification", "price": "0.00", "priceCurrency": "EUR" },
            "itemOffered": { "@type": "Service", "name": "Freemium", "category": "Offre gratuite entrepreneur" }
          },
          {
            "@type": "Offer",
            "name": "Premium",
            "description": "Accès au club international d'entrepreneurs francophones, veille mutualisée, rencontres en ligne, académie en ligne avec plus de 30h de formation.",
            "price": "30",
            "priceCurrency": "EUR",
            "priceSpecification": { "@type": "UnitPriceSpecification", "price": "30.00", "priceCurrency": "EUR", "unitText": "MONTH" },
            "itemOffered": { "@type": "Service", "name": "Premium", "category": "Offre d'entrée entrepreneur" }
          },
          {
            "@type": "Offer",
            "name": "Individualisé",
            "description": "Tout de Premium + intégration dans un Cercle d'entrepreneurs, mises en relation partenaires, micro-mentorat mensuel.",
            "price": "90",
            "priceCurrency": "EUR",
            "priceSpecification": { "@type": "UnitPriceSpecification", "price": "90.00", "priceCurrency": "EUR", "unitText": "MONTH" },
            "itemOffered": { "@type": "Service", "name": "Individualisé", "category": "Offre recommandée entrepreneur" }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Club Entrepreneur Toulouse & Afrique - Mare Nostrum",
      "url": "https://www.marenostrum.tech/club",
      "description": "Club d'accompagnement entrepreneur à Toulouse et en Afrique francophone. Mentorat, réseau, IA : accès gratuit, offres payantes dès 30€/mois.",
      "isPartOf": { "@type": "WebSite", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", ".hero-description"]
      }
    }
  ];

  const croissanceFaqs = [
    {
      question: "Qui peut rejoindre Mare Nostrum Croissance ?",
      answer: "Tout entrepreneur francophone qui veut accélérer son activité et son impact. Peu importe ton stade : que tu sois en phase d'idéation, en croissance ou déjà structuré, nous t'accompagnons pour transformer ton énergie en progrès concret."
    },
    {
      question: "Peut-on essayer avant de s'engager ?",
      answer: "Oui. L'offre Freemium est gratuite : tu rejoins le Club sans rien payer. L'offre Premium te permet ensuite de rejoindre le collectif sans engagement long terme. Dès ton inscription, tu reçois ton premier micro-mentorat de 20 minutes offert - pour avancer tout de suite, pas « plus tard »."
    },
    {
      question: "Je n'ai pas le temps de suivre un accompagnement intensif.",
      answer: "Justement, le Club Mare Nostrum est fait pour ça. Tu ne rajoutes pas du travail : tu remplaces du temps perdu par du temps utile. Les formats sont légers (rencontres en ligne, micro-mentorat à la demande, veille mutualisée livrée chaque semaine). En moyenne, nos membres gagnent entre 8 et 12 heures par semaine dès le deuxième mois."
    },
    {
      question: "Je n'ai pas les moyens pour une dépense fixe chaque mois.",
      answer: "L'offre Freemium est gratuite pour découvrir le Club. Ensuite, 30 € ou 90 € par mois - c'est le coût de 1 à 3 heures perdues à hésiter seul. Nos membres disent souvent : « Le jour où j'ai eu mon premier contrat grâce au Club, l'abonnement s'est remboursé dix fois. » Le retour sur investissement est concret : nouveaux clients, mises en relation, temps gagné, décisions plus rentables. C'est une dépense qui rapporte."
    },
    {
      question: "J'ai peur que ce soit trop général, pas adapté à mon projet.",
      answer: "Chaque membre bénéficie d'un accompagnement selon son niveau et ses besoins. Premium pour rompre l'isolement et poser les bases solides. Individualisé pour structurer la croissance et affiner l'offre. Freemium pour découvrir le Club gratuitement avant de choisir. Nos experts connaissent le quotidien des entrepreneurs - on parle concret, pas théorie."
    },
    {
      question: "Je suis déjà accompagné ailleurs.",
      answer: "Parfait. Le Club vient compléter ce que tu fais déjà. Il t'apporte le regard collectif et la mise en relation que peu de programmes offrent. Nos membres l'utilisent pour accélérer entre deux expertises, valider des décisions ou sortir d'un blocage opérationnel. Mare Nostrum devient ton filet de sécurité entre les grands rendez-vous stratégiques."
    },
    {
      question: "Je ne vois pas en quoi c'est différent d'un simple réseau.",
      answer: "Un réseau te connecte, le Club t'accompagne. Chez Mare Nostrum, chaque mise en relation est orientée résultat : création d'occasions d'affaires, entraide sur des freins concrets, accès aux bons outils. C'est un espace où tu trouves des solutions en une heure, là où tu passerais trois jours seul à chercher."
    },
    {
      question: "Et si je n'étais pas au bon niveau pour rejoindre le Club ?",
      answer: "L'offre a été construite pour répondre au mieux aux besoins des entrepreneurs. Si vous choisissez un niveau qui n'est pas adapté, vous pouvez changer à tout moment de forfait."
    },
    {
      question: "Comment savoir si ça marche vraiment ?",
      answer: "Plus de 80 % des membres déclarent gagner du temps utile dès les trois premiers mois. 50 % se rémunèrent correctement dans les deux ans. 90 % affirment avoir une vision claire de leurs priorités au bout de 90 jours. Et surtout, chaque avancée est partagée au sein du collectif - tu progresses avec et grâce aux autres."
    },
    {
      question: "30 euros pour une communauté en ligne, j'en ai déjà des gratuites.",
      answer: "Les communautés gratuites n'ont pas de filtre. Ici, chaque membre est sélectionné, chaque rencontre est animée, et vous avez plus de 30 heures de formation incluses. Testez 30 jours : remboursé si cela ne vous convient pas."
    }
  ];

  useEffect(() => {
    if (location.hash === "#offres") {
      const element = document.getElementById("offres");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("success") === "true") {
      toast({
        title: "Bienvenue dans le Club !",
        description: "Ton abonnement est actif. Tu vas recevoir un email de confirmation.",
      });
    }
  }, [location.search]);

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="Club entrepreneur Toulouse : mentorat, réseau | Mare Nostrum"
        description="Club Mare Nostrum à Toulouse pour entrepreneurs : offre gratuite, Premium 30 €/mois, Individualisé 90 €/mois. Mentorat, réseau et outils IA."
        keywords="club entrepreneur toulouse, accompagnement entrepreneur toulouse, mentorat startup toulouse, accompagnement entrepreneur afrique, club entrepreneur francophone, incubateur toulouse, croissance entreprise toulouse, réseau entrepreneur toulouse, coaching entrepreneur, accompagnement startup francophonie, entrepreneuriat toulouse, entrepreneuriat afrique"
        structuredData={croissanceSchema}
        faqSchema={croissanceFaqs}
        
      />

      <Header />
      <main id="contenu" className="flex-1">

      {/* Hero Section : le fond s'estompe vers le bas au lieu de se couper net */}
      <div className="mn-fondu-heros">
      <PageHero
        eyebrow="Le Quai des Entrepreneurs · depuis Toulouse, dans tout l'espace francophone"
        title="Plongez dans Mare Nostrum"
        subtitle="Vos premiers outils d'IA, vos partenaires & clients, dans un seul espace digital. 50% de nos membres se rémunèrent en moins de 2 ans. Accès gratuit, offres payantes dès 30€/mois."
        size="lg"
        fond={photoFormation}
        visuel={<HeroPhoto srcs={[atelierRose, photoFresqueDoctorant]} />}
        ctas={
          <Button size="lg" variant="secondary" className="w-full sm:w-auto" onClick={() => {
            document.getElementById('offres')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Rejoindre l'équipage
            <ArrowRight aria-hidden="true" />
          </Button>
        }
      />
      </div>
      {/* Section 1 : Douleur Client */}
      <PainPoints />
      {/* Section 3 : Résultats Concrets */}
      <ImpactStats />

      {/* Section 2 : Offres (tarifs façon Vercel / Linear) */}
      <section id="offres" className="mn-section relative overflow-hidden" aria-label="Tarifs et offres du Club Entrepreneur">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px]" style={{ background: "radial-gradient(ellipse at 50% 0%, hsl(var(--mn-turquoise) / 0.14) 0%, transparent 62%)" }} />
        <div className="mn-cadre relative">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end mb-12 md:mb-16">
            <div>
              <h2 className="mn-titre-section text-foreground max-w-3xl mb-5" data-r>
                Nos offres d'accompagnement entrepreneur, Toulouse et Afrique
              </h2>
              <p className="mn-chapo mb-2" data-r>
                Choisis le niveau d'accompagnement qui te correspond
              </p>
              <p className="text-sm text-foreground/60" data-r>
                Survole chaque avantage pour en savoir plus
              </p>
            </div>

            {/* Sélecteur de facturation : segmenté (Vercel). La zone est détectée seule. */}
            <div className="flex items-center gap-1 rounded-xl border border-border bg-[hsl(var(--mn-voile)/0.04)] p-1 self-start lg:self-end" role="group" aria-label="Facturation" data-r>
              <button
                type="button"
                onClick={() => setSelectedBilling("monthly")}
                aria-pressed={selectedBilling === "monthly"}
                className={`min-h-11 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${selectedBilling === "monthly" ? "bg-foreground text-background shadow-sm" : "text-foreground/70 hover:text-foreground"}`}
              >
                Mensuel
              </button>
              <button
                type="button"
                onClick={() => setSelectedBilling("annual")}
                aria-pressed={selectedBilling === "annual"}
                className={`min-h-11 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${selectedBilling === "annual" ? "bg-foreground text-background shadow-sm" : "text-foreground/70 hover:text-foreground"}`}
              >
                Annuel
                <span className={`text-[13px] font-bold px-2 py-0.5 rounded-md ${selectedBilling === "annual" ? "bg-turquoise text-nuit" : "bg-turquoise/15 text-turquoise"}`}>
                  {selectedLocation === "france" ? "-20%" : "2 mois offerts"}
                </span>
              </button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
            {/* Freemium : inscription gratuite, sans paiement */}
            <div className="mn-panneau mn-spot flex flex-col p-6 md:p-8 transition-transform duration-300 hover:-translate-y-1" data-r>
              <h3 className="text-xl font-bold text-foreground mb-4">Freemium</h3>
              <div className="text-5xl font-bold tracking-tight text-foreground mb-2">
                Gratuit
              </div>
              <p className="text-sm text-foreground/60">Sans paiement · Sans engagement</p>

              <div className="my-6 rounded-lg border border-border bg-[hsl(var(--mn-voile)/0.04)] p-3">
                <p className="text-sm text-foreground/85">
                  Tu découvres le Club et son réseau
                </p>
              </div>

              <p className="text-sm font-semibold text-foreground mb-4">Pour rejoindre le Club sans payer</p>

              <ul className="space-y-4 mb-6">
                {freemiumFeatures.map((feature, idx) => (
                  <FeatureWithTooltip key={idx} feature={feature} />
                ))}
              </ul>

              {/* Ce que Premium ajoute : lignes grisées, pour voir la différence d'un coup d'œil. */}
              <div className="mb-8 flex-grow border-t border-border pt-5">
                <p className="text-sm font-semibold text-foreground/70 mb-3">Avec Premium</p>
                <ul className="space-y-3">
                  {premiumFeatures.slice(1).map((feature) => (
                    <li key={feature.label} className="flex items-start gap-3 text-sm text-foreground/70">
                      <Lock aria-hidden="true" className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="verre" size="lg" className="w-full mt-auto" onClick={() => openOnboarding("freemium")}>
                Rejoindre gratuitement
              </Button>
            </div>

            {/* Premium */}
            <div className="mn-panneau mn-spot flex flex-col p-6 md:p-8 transition-transform duration-300 hover:-translate-y-1" data-r>
              <h3 className="text-xl font-bold text-foreground mb-4">Premium</h3>
              <div className="text-5xl font-bold tracking-tight text-foreground mb-2">
                {getPrice("communaute")}
                <span className="text-lg font-normal text-foreground/60"> {getPricePeriod()}</span>
              </div>
              {getPriceDetail("communaute") && (
                <div className="mb-2">
                  <span className="inline-block bg-turquoise/15 text-turquoise text-sm font-bold px-2 py-0.5 rounded-md mr-2">{getPriceDetail("communaute")!.badge}</span>
                  <span className="text-sm text-foreground/70">{getPriceDetail("communaute")!.equiv}</span>
                  {getPriceDetail("communaute")!.saving && <p className="text-sm text-turquoise font-medium mt-0.5">{getPriceDetail("communaute")!.saving}</p>}
                </div>
              )}
              <p className="text-sm text-turquoise font-semibold">1 micro-mentorat offert dès votre arrivée</p>
              <p className="text-sm text-foreground/60 mt-1">Pas de frais d'entrée · Sans engagement</p>

              <div className="my-6 rounded-lg border border-border bg-[hsl(var(--mn-voile)/0.04)] p-3">
                <p className="text-sm text-foreground/85">
                  Tu lances ton activité et sors de l'isolement (0-12 mois, pré-revenu)
                </p>
              </div>

              <p className="text-sm font-semibold text-foreground mb-4">L'essentiel pour ne plus entreprendre seul</p>

              <ul className="space-y-4 mb-8 flex-grow">
                {premiumFeatures.map((feature, idx) => (
                  <FeatureWithTooltip key={idx} feature={feature} />
                ))}
              </ul>

              <Button variant="verre" size="lg" className="w-full mt-auto" onClick={() => openOnboarding("communaute")}>
                Rejoindre l'équipage
              </Button>
            </div>

            {/* Individualisé : LA carte recommandée, bordure vivante, texte ivoire sur fond carte */}
            <div className="relative lg:-my-4" data-r="echelle">
              <div className="mn-bord-vivant mn-spot relative flex h-full flex-col overflow-hidden rounded-[20px] p-6 md:p-8 text-foreground shadow-[0_30px_80px_-30px_hsl(var(--mn-turquoise)/0.45)]">
                <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2" style={{ background: "radial-gradient(ellipse at 50% 0%, hsl(var(--mn-turquoise) / 0.22) 0%, transparent 70%)" }} />
                <div className="relative mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-foreground">Individualisé</h3>
                  <span className="bg-turquoise text-nuit px-3 py-1 rounded-full text-[13px] font-bold uppercase tracking-wide">
                    Recommandé
                  </span>
                </div>
                <div className="relative text-5xl font-bold tracking-tight text-foreground mb-2">
                  {getPrice("groupe")}
                  <span className="text-lg font-normal text-foreground/60"> {getPricePeriod()}</span>
                </div>
                {getPriceDetail("groupe") && (
                  <div className="relative mb-2">
                    <span className="inline-block bg-turquoise/15 text-turquoise text-sm font-bold px-2 py-0.5 rounded-md mr-2">{getPriceDetail("groupe")!.badge}</span>
                    <span className="text-sm text-foreground/75">{getPriceDetail("groupe")!.equiv}</span>
                    {getPriceDetail("groupe")!.saving && <p className="text-sm font-semibold text-turquoise mt-0.5">{getPriceDetail("groupe")!.saving}</p>}
                  </div>
                )}
                <p className="relative text-sm font-semibold text-turquoise">Pré-diagnostic offert - valeur 300€</p>
                <p className="relative text-sm text-foreground/60 mt-1">Pas de frais d'entrée · Sans engagement</p>

                <div className="relative my-6 rounded-lg border border-turquoise/25 bg-turquoise/10 p-3">
                  <p className="text-sm text-foreground/90">
                    Tu as tes premiers clients et veux accélérer (1K-10K€ MRR)
                  </p>
                </div>

                <p className="relative text-sm font-semibold text-foreground mb-4">L'indispensable pour accélérer votre traction</p>

                <ul className="relative space-y-4 mb-8 flex-grow">
                  {groupeFeatures.map((feature, idx) => (
                    <FeatureWithTooltipLight key={idx} feature={feature} />
                  ))}
                </ul>

                {/* Offre recommandée : SEUL bouton plein turquoise de la page. */}
                <Button variant="secondary" size="lg" className="relative w-full mt-auto" style={{ boxShadow: "var(--shadow-cta)" }} onClick={() => openOnboarding("groupe")}>
                  Rejoindre l'équipage
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          {/* Tableau comparatif : panneau à filets, colonne recommandée teintée */}
          <div className="mt-20 md:mt-28" data-r>
            <p className="text-sm font-semibold text-foreground mb-5">Comparaison détaillée</p>
            <div className="mn-panneau overflow-x-auto">
              <table className="w-full text-[13px] md:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="text-left py-4 px-4 md:px-6 text-foreground font-medium w-[34%] md:w-[40%]"><span className="sr-only">Avantage</span></th>
                    <th scope="col" className="py-4 px-1 md:px-4 text-center font-bold text-foreground">Freemium</th>
                    <th scope="col" className="py-4 px-1 md:px-4 text-center font-bold text-foreground">Premium</th>
                    <th scope="col" className="py-4 px-1 md:px-4 text-center font-bold text-turquoise bg-turquoise/10">Individualisé</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Accès Club International", f: true, c: true, g: true },
                    { feature: "Veille mutualisée mensuelle", f: true, c: true, g: true },
                    { feature: "Rencontre en ligne", f: true, c: true, g: true },
                    { feature: "Académie en ligne de l'incubateur +30h", f: false, c: true, g: true },
                    { feature: "Avantages négociés auprès de nos partenaires", f: false, c: true, g: true },
                    { feature: "Intégration dans un Cercle", f: false, c: false, g: true },
                    { feature: "Mises en relation partenaires", f: false, c: false, g: true },
                    { feature: "Micro-mentorat mensuel", f: false, c: "1×", g: "1×" },
                  ].map(({ feature, f, c, g }) => {
                    const cellule = (val: boolean | string, accent = false) => (
                      <td className={`py-3.5 px-1 md:px-4 text-center ${accent ? "bg-turquoise/[0.06]" : ""}`}>
                        {val === true ? <><CheckCircle2 aria-hidden="true" className="h-4 w-4 mx-auto text-turquoise" /><span className="sr-only">Inclus</span></> :
                         val === false ? <><span aria-hidden="true" className="text-foreground/60 font-bold text-lg leading-none">-</span><span className="sr-only">Non inclus</span></> :
                         <span className="font-semibold text-turquoise">{val}</span>}
                      </td>
                    );
                    return (
                      <tr key={feature} className="border-b border-border transition-colors hover:bg-[hsl(var(--mn-voile)/0.03)]">
                        <th scope="row" className="py-3.5 pl-3 pr-1 md:px-6 text-left text-foreground/85 font-medium">{feature}</th>
                        {cellule(f)}
                        {cellule(c)}
                        {cellule(g, true)}
                      </tr>
                    );
                  })}
                  <tr>
                    <th scope="row" className="py-5 pl-3 pr-1 md:px-6 text-left font-bold text-foreground">
                      Prix mensuel · {selectedLocation === "france" ? "France" : "Rép. du Congo"}
                    </th>
                    <td className="py-5 px-1 md:px-4 text-center font-bold text-foreground">
                      Gratuit
                    </td>
                    <td className="py-5 px-1 md:px-4 text-center font-bold text-foreground">
                      {selectedLocation === "france" ? "30€" : "10 000 XOF"}
                    </td>
                    <td className="py-5 px-1 md:px-4 text-center font-bold text-turquoise bg-turquoise/10">
                      {selectedLocation === "france" ? "90€" : "30 000 XOF"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 rounded-[20px] border border-border bg-[hsl(var(--mn-voile)/0.03)] p-6 md:flex-row md:items-center md:justify-between md:p-8" data-r>
            <p className="text-lg font-semibold text-foreground">Pas sûr de quelle offre choisir ?</p>
            <Button asChild variant="verre" size="lg" className="w-full md:w-auto">
              <Link to="/contact">
                Parler à Mare Nostrum
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Onboarding + Stripe Embedded Checkout */}
      {onboardingOffer && (
        <ClubOnboarding
          open={onboardingOffer !== null}
          onClose={() => { setOnboardingOffer(null); setRestoredCheckout(null); }}
          offer={onboardingOffer}
          location={selectedLocation}
          billing={selectedBilling}
          initialPhase={restoredCheckout ? "success" : undefined}
          initialPrenom={restoredCheckout?.prenom}
          initialEmail={restoredCheckout?.email}
        />
      )}
      {/* Section 4 : Témoignages, mur décalé */}
      <section className="mn-section !pt-0" aria-label="Témoignages de membres du Club Entrepreneur">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Ce que disent nos membres entrepreneurs
          </h2>
          <div className="grid gap-4 lg:grid-cols-3 lg:items-start">
            <div data-r>
              <TestimonialCard
                text="J'ai trouvé mon premier client grâce à une mise en relation au Club. 30€ pour un contrat à 2000€, le calcul est vite fait."
                author="Adam"
                role="Membre du Club Mare Nostrum"
              />
            </div>
            <div className="lg:mt-16" data-r>
              <TestimonialCard
                text="Je ne perds plus 3 heures sur LinkedIn pour faire ma veille. Tout arrive trié dans ma messagerie du Club."
                author="Aristide"
                role="Membre du Club Mare Nostrum"
              />
            </div>
            <div className="lg:mt-32" data-r>
              <TestimonialCard
                text="La session d'accompagnement m'a obligé à poser un plan d'action clair. En 2 mois, j'ai réussi à lancer ma campagne de tests et à trouver mes premiers beta-testeurs."
                author="Annabel"
                role="Membre du Club Mare Nostrum"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Photos Ateliers : texte collant à gauche, photo qui s'ouvre à droite */}
      <section className="mn-section border-t border-border" style={{ background: "hsl(var(--mn-nuit))" }} aria-label="Photos des ateliers et sessions d'accompagnement">
        <div className="mn-cadre grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="mn-titre-section text-foreground mb-6" data-r>
              Nos ateliers d'accompagnement entrepreneur en action
            </h2>
            <p className="mn-chapo" data-r>
              Sessions de travail collaboratives avec les entrepreneurs à Toulouse et en Afrique francophone
            </p>
          </div>
          <div className="group relative overflow-hidden rounded-[18px] border border-border" data-r="masque">
            <img src={atelierRose} alt="Atelier d'accompagnement entrepreneur Mare Nostrum à Toulouse avec experts et participants" loading="lazy" width="600" height="400" className="w-full h-[280px] md:h-[460px] object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none" />
            <div className="absolute inset-0 flex items-end" style={{ background: "linear-gradient(180deg, hsl(var(--mn-ink) / 0.0) 40.0%, hsl(var(--mn-ink) / 0.068) 50.0%, hsl(var(--mn-ink) / 0.239) 60.0%, hsl(var(--mn-ink) / 0.46) 70.0%, hsl(var(--mn-ink) / 0.681) 80.0%, hsl(var(--mn-ink) / 0.852) 90.0%, hsl(var(--mn-ink) / 0.92) 100.0%)" }}>
              <div className="p-6 md:p-8 text-foreground">
                <h3 className="text-xl md:text-2xl font-bold mb-1">Ateliers thématiques</h3>
                <p className="text-sm text-foreground/80">Workshops et masterclasses avec nos experts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection title="FAQ : Réponses à vos objections les plus courantes" faqs={croissanceFaqs} />

      {/* Appel final : faisceaux et halo */}
      <section className="relative overflow-hidden mn-section text-center">
        <FondPhoto src={fondAppelClub} cote="plein" />
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <h2 className="mn-titre-heros text-foreground mx-auto max-w-4xl mb-6 md:mb-8 break-words" data-r>
            Prêt à accélérer votre entreprise avec un accompagnement sur mesure ?
          </h2>
          <p className="mn-chapo mx-auto mb-10" data-r>
            Clarifie ta vision, structure ta stratégie et accélère ta croissance avec le Club Entrepreneur Mare Nostrum à Toulouse
          </p>
          {/* Le bouton d'adhésion ramène aux offres : c'est ici que l'objection vient
              de tomber (FAQ juste au-dessus), et c'était jusqu'ici une impasse -
              les deux boutons menaient au formulaire de contact. */}
          <div className="mn-cta-row mn-cta-row--center" data-r>
            <Button
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
              style={{ boxShadow: "var(--shadow-cta)" }}
              onClick={() => document.getElementById("offres")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              <MessageSquare aria-hidden="true" />
              Essayer 30 jours gratuits
            </Button>
            <Button asChild size="lg" variant="verre" className="w-full sm:w-auto">
              <Link to="/contact">
                <Calendar aria-hidden="true" />
                Réserver une session découverte
              </Link>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default Croissance;
