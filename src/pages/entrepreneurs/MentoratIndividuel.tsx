import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle2, ArrowRight, Calendar, MessageSquare, Target, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";

// Import real team photos
import alexisJanicot from "@/assets/team/alexis-janicot.png";
import alainJanicot from "@/assets/team/alain-janicot.png";
import khalidEzzemani from "@/assets/team/khalid-ezzemani.png";
import FondPhoto from "@/components/FondPhoto";
import atelierRoseFond from "@/assets/atelier-rose.jpg";
import formationWorkshopFond from "@/assets/formation-workshop.jpg";

const mentors = [
  {
    name: "Alexis Janicot",
    role: "Co-fondateur & CEO",
    expertise: "Stratégie, développement commercial, levée de fonds",
    image: alexisJanicot
  },
  {
    name: "Alain Janicot",
    role: "Co-fondateur & Président",
    expertise: "Gouvernance, mentorat senior, développement international",
    image: alainJanicot
  },
  {
    name: "Khalid Ezzemani",
    role: "Directeur Maroc",
    expertise: "Développement Afrique, entrepreneuriat francophone, stratégie marché",
    image: khalidEzzemani
  }
];

const MentoratIndividuel = () => {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mentorat Entrepreneur Individuel",
    "description": "Séances de mentorat individuelles avec des entrepreneurs expérimentés. Accompagnement personnalisé pour débloquer vos challenges.",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum"
    },
    "serviceType": "Mentorat Entrepreneurial"
  };

  const faqs = [
    {
      question: "Comment se déroule une séance de mentorat ?",
      answer: "Chaque séance dure 1 heure en visioconférence. Vous définissez l'ordre du jour selon vos priorités. Le mentor vous apporte conseils, retours d'expérience et vous aide à structurer votre réflexion et vos actions."
    },
    {
      question: "Comment choisir mon mentor ?",
      answer: "Après un premier échange avec notre équipe, nous vous proposons le mentor le plus adapté à votre projet, votre secteur et vos besoins spécifiques. Vous pouvez également exprimer vos préférences."
    },
    {
      question: "Quelle est la fréquence recommandée ?",
      answer: "Nous recommandons une séance toutes les 2 à 4 semaines pour maintenir une dynamique tout en vous laissant le temps d'implémenter les actions. La fréquence peut s'adapter selon vos besoins."
    },
    {
      question: "Puis-je annuler ou reporter une séance ?",
      answer: "Oui, vous pouvez reporter une séance jusqu'à 24h avant l'heure prévue. Nous comprenons que l'agenda d'un entrepreneur est parfois imprévisible."
    }
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        sansFilAuto
        title="Mentorat entrepreneur individuel | Mare Nostrum"
        description="Séances de mentorat individuelles avec des entrepreneurs expérimentés pour débloquer vos blocages et accélérer votre projet."
        keywords="mentorat entrepreneur, coaching startup, accompagnement individuel, mentor business, conseil entrepreneur"
        structuredData={pageSchema}
        faqSchema={faqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* Hero Section */}
      <PageHero
        fond={atelierRoseFond}
        breadcrumbs={
          <Breadcrumbs
                        items={[
                          { label: "Entrepreneurs", href: "/entrepreneurs/accompagnement-francophonie-afrique" },
                          { label: "Mentorat individuel", href: "/entrepreneurs/mentorat-individuel" }
                        ]}
                      />
        }
        title="Mentorat Entrepreneur Individuel"
        subtitle="Des séances personnalisées avec des entrepreneurs expérimentés pour débloquer vos challenges"
        ctas={
          <Button asChild size="lg" variant="secondary" >
                        <Link to="/contact">
                          Réserver ma première séance
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
        }
      />

      {/* Comment ça fonctionne : quatre étapes reliées par un filet */}
      <section className="mn-section pt-8 md:pt-12">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Comment ça fonctionne
          </h2>

          <ol className="mn-grille-filets md:grid-cols-4">
            {[
              { titre: "Premier contact", texte: "Échangez avec notre équipe pour définir vos besoins et objectifs" },
              { titre: "Matching mentor", texte: "Nous vous proposons le mentor le plus adapté à votre projet" },
              { titre: "Séances régulières", texte: "Des rendez-vous de 1h en visio selon votre rythme" },
              { titre: "Suivi continu", texte: "Accompagnement entre les séances et accès à nos ressources" },
            ].map(({ titre, texte }, i) => (
              <li key={titre} className="group p-6 md:p-8 transition-colors hover:bg-foreground/[0.03]" data-r>
                <span className="mn-chiffre mb-6 block !text-[clamp(44px,30px+2vw,64px)] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">{i + 1}</span>
                <h3 className="font-bold text-lg tracking-tight text-foreground mb-2">{titre}</h3>
                <p className="text-sm text-muted-foreground">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bénéfices : titre collant à gauche, liste en deux colonnes à droite */}
      <section className="mn-section border-y border-border bg-foreground/[0.02]">
        <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className="mn-titre-section text-foreground lg:sticky lg:top-32 lg:self-start" data-r>
            Ce que vous apporte le mentorat
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { Icon: Target, titre: "Clarté stratégique", texte: "Prenez du recul sur votre projet et clarifiez votre vision et vos priorités" },
              { Icon: MessageSquare, titre: "Retour d'expérience", texte: "Bénéficiez de l'expérience d'entrepreneurs qui sont passés par les mêmes étapes" },
              { Icon: Users, titre: "Réseau qualifié", texte: "Accédez à notre réseau de partenaires, investisseurs et experts" },
              { Icon: Calendar, titre: "Flexibilité totale", texte: "Des séances adaptées à votre emploi du temps, en présentiel ou à distance" },
              { Icon: Clock, titre: "Gain de temps", texte: "Évitez les erreurs classiques et accélérez votre progression" },
              { Icon: CheckCircle2, titre: "Responsabilisation", texte: "Un cadre régulier qui vous pousse à avancer et à tenir vos engagements" },
            ].map(({ Icon, titre, texte }) => (
              <div key={titre} className="mn-bento mn-spot group p-6" data-r>
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-bold text-lg tracking-tight text-foreground mb-2">{titre}</h3>
                <p className="text-muted-foreground text-sm">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos mentors : portraits en grille bento */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-5" data-r>
            Nos mentors
          </h2>
          <p className="mn-chapo mb-12 md:mb-16" data-r>
            Des entrepreneurs expérimentés qui partagent leur expertise et leur réseau
          </p>

          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {mentors.map((mentor, index) => (
              <div key={index} className="mn-bento mn-spot group p-6" data-r>
                <img loading="lazy" decoding="async" width={96} height={96}
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-24 h-24 rounded-full mb-5 object-cover ring-1 ring-turquoise/30 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <h3 className="font-bold text-foreground text-xl tracking-tight">{mentor.name}</h3>
                <p className="text-turquoise font-medium text-sm mb-3">{mentor.role}</p>
                <p className="text-muted-foreground text-sm">{mentor.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appel */}
      <section className="mn-section relative overflow-hidden pt-0">
        <FondPhoto src={formationWorkshopFond} cote="plein" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--mn-turquoise) / 0.16), transparent 60%)" }} />
        <div className="mn-cadre relative">
          <div className="mn-bord-vivant mn-spot rounded-[24px] px-6 py-14 md:px-16 md:py-20" data-r>
            <h2 className="mn-titre-section text-foreground max-w-3xl mb-6">
              Prêt à être accompagné ?
            </h2>
            <p className="mn-chapo mb-10">
              Réservez un premier échange gratuit pour discuter de vos besoins et découvrir comment le mentorat peut vous aider.
            </p>
            <div className="mn-cta-row">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Réserver un échange gratuit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="verre">
                <Link to="/entrepreneurs/test-maturite-projet">
                  Faire le test de maturité
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lien retour silo */}
      <section className="pb-4">
        <div className="mn-cadre">
          <Link
            to="/entrepreneurs/accompagnement-francophonie-afrique"
            className="group inline-flex min-h-11 items-center font-medium text-foreground transition-colors hover:text-turquoise"
          >
            <ArrowRight className="h-4 w-4 mr-2 rotate-180 transition-transform group-hover:-translate-x-1" />
            Découvrir tous nos programmes d'accompagnement
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        title="Questions fréquentes"
        faqs={faqs}
      />

      </main>
      <Footer />
    </div>
  );
};

export default MentoratIndividuel;
