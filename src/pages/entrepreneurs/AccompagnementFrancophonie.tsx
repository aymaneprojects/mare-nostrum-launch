import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Globe, Users, Rocket, CheckCircle2, ArrowRight, Sparkles, Target } from "lucide-react";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import photoFrancophonie from "@/assets/francophonie-scientifique.jpg";
import FondPhoto from "@/components/FondPhoto";
import atelierRoseFond from "@/assets/atelier-rose.jpg";
import fresqueDoctorant from "@/assets/fresque-doctorant.jpg";
import { photoPour } from "@/data/photos";

const AccompagnementFrancophonie = () => {
  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Incubateur Impact Toulouse-Casablanca",
      "description": "Accompagnement personnalisé pour entrepreneurs à impact dans l'espace francophone. Programmes Tremplin, Ascension et Élite.",
      "provider": {
        "@type": "Organization",
        "name": "Mare Nostrum",
        "sameAs": "https://www.marenostrum.tech"
      },
      "areaServed": [
        { "@type": "Country", "name": "France" },
        { "@type": "Country", "name": "Maroc" },
        { "@type": "Country", "name": "Sénégal" },
        { "@type": "Country", "name": "Côte d'Ivoire" }
      ],
      "serviceType": "Incubateur Entrepreneuriat"
    }
  ];

  const faqs = [
    {
      question: "À qui s'adressent vos programmes d'accompagnement ?",
      answer: "Nos programmes s'adressent aux entrepreneurs et porteurs de projets à impact dans l'espace francophone : France, Maroc, Sénégal, Côte d'Ivoire et autres pays francophones. Que vous soyez en phase d'idéation ou en développement, nous avons un programme adapté."
    },
    {
      question: "Quelle est la différence entre Tremplin, Ascension et Élite ?",
      answer: "Tremplin est pour les porteurs d'idées qui veulent valider leur projet. Ascension accompagne les entrepreneurs avec un projet validé qui cherchent à structurer leur croissance. Élite est notre programme premium avec un accompagnement intensif et personnalisé."
    },
    {
      question: "Comment candidater à un programme ?",
      answer: "Commencez par notre test de maturité projet gratuit. Selon votre score, nous vous recommanderons le programme le plus adapté et vous pourrez ensuite prendre rendez-vous pour un entretien."
    },
    {
      question: "Les programmes sont-ils en présentiel ou à distance ?",
      answer: "Nous proposons un format hybride. Les sessions de groupe peuvent être suivies à distance, et des rencontres présentielles sont organisées régulièrement à Toulouse et Casablanca."
    }
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="Entrepreneur Toulouse et Afrique | Mare Nostrum"
        description="Accompagnement d'entrepreneurs à impact à Toulouse et en Afrique francophone : programmes Tremplin, Ascension et Elite, mentorat, financement."
        keywords="incubateur toulouse, entrepreneuriat toulouse, entrepreneuriat afrique, accompagnement entrepreneur toulouse, startup impact toulouse, incubateur afrique, entrepreneur afrique francophone, mentorat entrepreneur toulouse, accompagnement startup afrique, incubateur casablanca, creation entreprise toulouse, accelerateur toulouse"
        structuredData={pageSchema}
        faqSchema={faqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      <PageHero
        size="lg"
        fond={fresqueDoctorant}
        eyebrow="Toulouse · Casablanca"
        title="Incubateur pour Entrepreneurs à Impact"
        subtitle="Un accompagnement personnalisé pour transformer votre vision en réalité. Rejoignez une communauté d'entrepreneurs engagés dans l'espace francophone."
        ctas={
          <>
            <Button asChild size="lg" variant="secondary" >
              <Link to="/entrepreneurs/test-maturite-projet">
                Tester la maturité de mon projet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="verre">
              <Link to="/contact">
                Nous contacter
              </Link>
            </Button>
          </>
        }
      />

      {/* Vision : photo qui s'ouvre, texte, puis trois valeurs à filets */}
      <section className="mn-section pt-8 md:pt-12">
        <div className="mn-cadre">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20 mb-16 md:mb-24">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[18px]" data-r="masque">
              <img src={photoPour(photoFrancophonie).src} srcSet={photoPour(photoFrancophonie).srcSet || undefined} sizes="(min-width: 1024px) 50vw, 100vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </figure>
            <div>
              <h2 className="mn-titre-section text-foreground mb-6" data-r>
                Notre vision de l'accompagnement
              </h2>
              <p className="mn-chapo" data-r>
                Nous croyons que l'entrepreneuriat à impact est un levier de transformation pour l'espace francophone. 
                Notre approche combine expertise locale et vision internationale pour vous accompagner dans votre aventure entrepreneuriale.
              </p>
            </div>
          </div>

          <div className="mn-grille-filets md:grid-cols-3">
            {[
              { Icon: Globe, titre: "Réseau francophone", texte: "Accédez à un écosystème d'entrepreneurs, mentors et partenaires à travers la francophonie" },
              { Icon: Users, titre: "Accompagnement humain", texte: "Des mentors expérimentés qui comprennent vos défis et vous guident à chaque étape" },
              { Icon: Target, titre: "Impact mesurable", texte: "Des méthodologies éprouvées pour mesurer et maximiser l'impact de votre projet" },
            ].map(({ Icon, titre, texte }) => (
              <div key={titre} className="group p-6 md:p-8 transition-colors hover:bg-foreground/[0.03]" data-r>
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-foreground mb-3">{titre}</h3>
                <p className="text-muted-foreground">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les 3 offres */}
      <section className="mn-section border-y border-border bg-foreground/[0.02]">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-5" data-r>
            Nos programmes d'accompagnement
          </h2>
          <p className="mn-chapo mb-12 md:mb-16" data-r>
            Trois niveaux d'accompagnement adaptés à votre stade de développement
          </p>

          <div className="grid items-stretch gap-4 md:grid-cols-3 md:gap-6">
            {[
              { Icon: Sparkles, nom: "Tremplin", pour: "Pour les porteurs d'idées", texte: "Validez votre idée et structurez les bases de votre projet entrepreneurial.", points: ["Ateliers de validation d'idée", "Sessions de groupe", "Accès à la communauté"], vedette: false },
              { Icon: Rocket, nom: "Ascension", pour: "Pour les projets validés", texte: "Structurez votre croissance avec un accompagnement régulier et des outils professionnels.", points: ["Mentorat mensuel", "Ateliers thématiques", "Accès au réseau partenaires", "Outils de pilotage"], vedette: true },
              { Icon: Users, nom: "Élite", pour: "Accompagnement premium", texte: "Un accompagnement intensif et personnalisé pour accélérer votre développement.", points: ["Mentorat hebdomadaire", "Accès VIP aux événements", "Mise en relation investisseurs", "Support prioritaire"], vedette: false },
            ].map(({ Icon, nom, pour, texte, points, vedette }) => (
              <article key={nom} className={`mn-spot group relative flex flex-col p-6 md:p-8 ${vedette ? "mn-bord-vivant rounded-[18px] md:-my-4 md:py-12" : "mn-bento"}`} data-r>
                {vedette && (
                  <div className="absolute right-6 top-6 rounded-md bg-turquoise px-3 py-1 text-sm font-bold text-nuit md:right-8 md:top-8">
                    Populaire
                  </div>
                )}
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mn-titre-section !text-[clamp(28px,22px+1.2vw,38px)] text-foreground mb-2">{nom}</h3>
                <p className="text-turquoise font-medium mb-4">{pour}</p>
                <p className="text-muted-foreground mb-6">{texte}</p>
                <ul className="mt-auto space-y-3 border-t border-border pt-6">
                  {points.map((p) => (
                    <li key={p} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-turquoise mr-3 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-foreground/85">{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Outils : deux cartes bento cliquables, flèche ronde */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Outils et ressources
          </h2>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {[
              { to: "/entrepreneurs/test-maturite-projet", titre: "Test de maturité projet", texte: "Évaluez où vous en êtes en 5 minutes et découvrez le programme adapté à votre situation.", lien: "Faire le test" },
              { to: "/entrepreneurs/mentorat-individuel", titre: "Mentorat individuel", texte: "Des séances personnalisées avec nos mentors experts pour débloquer vos challenges.", lien: "En savoir plus" },
            ].map(({ to, titre, texte, lien }) => (
              <Link key={to} to={to} className="mn-bento mn-spot group flex min-h-[260px] flex-col p-6 md:p-8" data-r>
                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-4 transition-colors group-hover:text-turquoise">
                  {titre}
                </h3>
                <p className="text-muted-foreground max-w-md">{texte}</p>
                <span className="mt-auto flex items-center justify-between pt-10 font-medium text-turquoise">
                  {lien}
                  <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Appel final */}
      <section className="mn-section relative overflow-hidden pt-0">
        <FondPhoto src={atelierRoseFond} cote="plein" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--mn-turquoise) / 0.16), transparent 60%)" }} />
        <div className="mn-cadre relative">
          <div className="mn-bord-vivant mn-spot rounded-[24px] px-6 py-14 md:px-16 md:py-20" data-r>
            <h2 className="mn-titre-section text-foreground max-w-3xl mb-6">
              Prêt à rejoindre la communauté ?
            </h2>
            <p className="mn-chapo mb-10">
              Commencez par évaluer la maturité de votre projet. En 5 minutes, découvrez le programme le plus adapté à votre situation.
            </p>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link to="/entrepreneurs/test-maturite-projet">
                Évaluer mon projet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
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

export default AccompagnementFrancophonie;
