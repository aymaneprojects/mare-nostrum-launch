import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, BarChart3, Bot, Lightbulb, GraduationCap, Cog, TrendingUp, Users, ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import atelierRose from "@/assets/atelier-rose.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FAQSection from "@/components/FAQSection";
import FondPhoto from "@/components/FondPhoto";
import ylookProgramme from "@/assets/ylook-programme.jpg";
import francoFond from "@/assets/francophonie-scientifique.jpg";
import { photoPour } from "@/data/photos";

const OffreIA = () => {
  const services = [
    {
      icon: GraduationCap,
      title: "Formation en IA",
      description: "Formez vos équipes aux fondamentaux de l'intelligence artificielle et du machine learning. Programmes adaptés à tous niveaux.",
      features: ["Cours pratiques", "Tous niveaux", "Certification"]
    },
    {
      icon: Users,
      title: "Ateliers IA",
      description: "Ateliers pratiques pour découvrir et expérimenter les outils d'IA appliqués à votre secteur d'activité.",
      features: ["Hands-on", "Cas concrets", "Interactif"]
    },
    {
      icon: Cog,
      title: "Automatisations",
      description: "Automatisez vos processus métiers grâce à l'IA : gain de temps, réduction des erreurs, efficacité accrue.",
      features: ["Workflows", "Intégrations", "ROI mesurable"]
    },
    {
      icon: Bot,
      title: "Agents IA",
      description: "Développement d'agents intelligents sur mesure : chatbots, assistants virtuels, systèmes de recommandation.",
      features: ["Sur mesure", "24/7", "Multi-canal"]
    },
    {
      icon: BarChart3,
      title: "Études de marché IA",
      description: "Analyses prédictives et études de marché augmentées par l'IA et les statistiques avancées.",
      features: ["Data-driven", "Prédictif", "Actionnable"]
    },
    {
      icon: TrendingUp,
      title: "Machine Learning",
      description: "Modèles statistiques et algorithmes de machine learning pour optimiser vos décisions business.",
      features: ["Modèles custom", "Optimisation", "Scalable"]
    }
  ];

  const iaFaqs = [
    {
      question: "Quels types de projets IA accompagnez-vous ?",
      answer: "Nous accompagnons tous types de projets : automatisation de processus, chatbots et agents conversationnels, analyses prédictives, études de marché augmentées, et intégration d'IA dans des produits existants. Nos solutions s'adaptent aux startups comme aux entreprises établies."
    },
    {
      question: "Faut-il des compétences techniques pour bénéficier de vos services ?",
      answer: "Non, nos services sont conçus pour être accessibles à tous. Nous adaptons notre accompagnement à votre niveau technique, depuis la sensibilisation jusqu'à l'implémentation technique avancée. Notre approche pédagogique permet à chacun de comprendre et exploiter l'IA."
    },
    {
      question: "Combien coûte une formation ou un atelier IA ?",
      answer: "Les tarifs varient selon le format et la durée. Nous proposons des ateliers découverte, des formations sur plusieurs jours et des accompagnements sur mesure. Contactez-nous pour un devis personnalisé adapté à vos besoins et votre budget."
    },
    {
      question: "Comment l'IA peut-elle aider mon projet entrepreneurial ?",
      answer: "L'IA peut vous aider à automatiser des tâches répétitives, analyser vos données pour prendre de meilleures décisions, améliorer l'expérience client, optimiser vos opérations et créer de nouveaux produits ou services innovants. Nous identifions ensemble les cas d'usage les plus pertinents pour votre activité."
    },
    {
      question: "Quelle est votre méthodologie d'accompagnement ?",
      answer: "Notre approche combine expertise entrepreneuriale et technique : audit de vos besoins, identification des cas d'usage prioritaires, proof of concept rapide, formation de vos équipes, et accompagnement au déploiement. La dimension entrepreneuriale est intégrée à chaque étape."
    }
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="IA pour entrepreneurs : formation et agents | Mare Nostrum"
        description="Intégrez l'IA dans votre projet : formation, ateliers, automatisations, agents IA et études de marché. Mare Nostrum, Toulouse, Paris, Casablanca."
        keywords="intelligence artificielle entrepreneur, formation IA, machine learning business, automatisation IA, agents IA, étude de marché IA, statistiques ML, toulouse, paris, casablanca"
        faqSchema={iaFaqs}
      />
      <Header />
      <main id="contenu" className="flex-1">

      <PageHero
        size="lg"
        fond={ylookProgramme}
        visuel={<HeroPhoto srcs={[atelierRose, formationWorkshop]} />}
        eyebrow="Mare Nostrum IA"
        title="L'IA au service de votre projet entrepreneurial"
        subtitle="Transformez votre entreprise grâce à l'intelligence artificielle. De la formation aux solutions sur mesure, nous vous accompagnons."
        ctas={
          <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
            <Link to="/contact">
              Discuter de votre projet
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      {/* Pourquoi : grille à filets, trois colonnes (Vercel) */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-10 md:mb-14" data-r>
            Pourquoi intégrer l'IA dans votre projet ?
          </h2>
          <div className="mn-grille-filets md:grid-cols-3" data-r>
            {[
              { Icon: Lightbulb, title: "Avantage compétitif", text: "Différenciez-vous en exploitant les technologies les plus avancées pour résoudre les problèmes de vos clients" },
              { Icon: TrendingUp, title: "Scalabilité", text: "L'IA vous permet d'automatiser et de scaler vos opérations sans multiplier les ressources humaines" },
              { Icon: BarChart3, title: "Décisions data-driven", text: "Prenez des décisions éclairées basées sur l'analyse de données et les prédictions de vos modèles" },
            ].map(({ Icon, title, text }) => (
              <article key={title} className="group p-6 md:p-10 transition-colors duration-300 hover:!bg-[hsl(var(--mn-voile)/0.04)]">
                <Icon className="mb-8 h-7 w-7 text-turquoise transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden="true" />
                <h3 className="mn-titre-carte mb-3 text-foreground">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services : bento asymétrique, une grande carte à bordure vivante */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-2 md:items-end">
            <h2 className="mn-titre-section text-foreground" data-r>Nos services IA & Data</h2>
            <p className="mn-chapo md:justify-self-end" data-r>
              Une équipe pluridisciplinaire combinant expertise entrepreneuriale, statistiques avancées et technologies d'intelligence artificielle
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-6">
            {services.map((service, index) => (
              <article key={index} className={`mn-spot group relative flex flex-col p-6 md:p-8 ${index === 0 ? "mn-panneau mn-bord-vivant md:col-span-4 md:row-span-2" : "mn-bento md:col-span-2"}`} data-r>
                <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className={`mb-3 text-foreground ${index === 0 ? "mn-titre-carte md:!text-3xl" : "mn-titre-carte"}`}>{service.title}</h3>
                <p className="mb-8 max-w-xl text-muted-foreground">{service.description}</p>
                {index === 0 && (
                  <div data-r="masque" className="mb-8 hidden min-h-48 flex-1 overflow-hidden rounded-xl ring-1 ring-border md:block" aria-hidden="true">
                    <img src={photoPour(formationWorkshop).src} srcSet={photoPour(formationWorkshop).srcSet || undefined} sizes="(min-width: 1024px) 50vw, 100vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                )}
                <ul className="mt-auto flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-[hsl(var(--mn-voile)/0.04)] px-3 py-1.5 text-sm text-foreground/85 transition-colors group-hover:border-turquoise/40">
                      <Check className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approche : titre collant à gauche, étapes à filets à droite, carte vivante */}
      <section className="mn-section border-t border-border">
        <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="mn-titre-section text-foreground mb-6" data-r>Notre approche</h2>
            <p className="mn-chapo mb-10" data-r>
              Une méthodologie éprouvée qui combine expertise technique et vision entrepreneuriale pour maximiser l'impact de l'IA sur votre activité.
            </p>
            <div className="mn-panneau mn-bord-vivant p-6 md:p-8" data-r>
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25"><Brain className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="mn-titre-carte text-foreground mb-4">Dimension entrepreneuriale intégrée</h3>
              <p className="text-muted-foreground mb-6">
                Notre expertise unique combine la maîtrise des technologies IA avec une compréhension profonde des enjeux entrepreneuriaux. 
                Chaque solution est pensée pour générer de la valeur business.
              </p>
              <ul className="space-y-3">
                {["ROI mesurable sur chaque projet", "Solutions adaptées à votre stade de développement", "Accompagnement stratégique et opérationnel"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-foreground/85">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-md bg-turquoise/15 text-turquoise"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="border-t border-border">
            {[
              { n: "1", t: "Audit de vos besoins", d: "Identification des cas d'usage IA les plus pertinents pour votre activité." },
              { n: "2", t: "Formation personnalisée", d: "Montée en compétences de vos équipes sur les outils et concepts clés." },
              { n: "3", t: "Proof of Concept", d: "Prototypage rapide pour valider la valeur avant investissement majeur." },
              { n: "4", t: "Déploiement & suivi", d: "Accompagnement continu pour garantir le succès de vos projets IA." },
            ].map(({ n, t, d }) => (
              <li key={n} className="group grid grid-cols-[auto_1fr] items-start gap-6 border-b border-border py-8 md:gap-10 md:py-10" data-r>
                <span className="mn-chiffre !text-[clamp(44px,24px+3vw,64px)] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">{n}</span>
                <div>
                  <h3 className="mn-titre-carte text-foreground mb-2 transition-colors group-hover:text-turquoise">{t}</h3>
                  <p className="text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FAQSection 
        faqs={iaFaqs}
        title="Questions fréquentes sur nos services IA"
      />

      {/* Appel final : faisceaux, titre centré */}
      <section className="relative overflow-hidden mn-section text-center">
        <FondPhoto src={francoFond} cote="plein" />
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <h2 className="mn-titre-heros text-foreground mx-auto max-w-4xl mb-6 break-words" data-r>
            Prêt à intégrer l'IA dans votre projet ?
          </h2>
          <p className="mn-chapo mx-auto mb-10" data-r>
            Discutons de vos besoins et définissons ensemble comment l'intelligence artificielle 
            peut accélérer votre développement entrepreneurial.
          </p>
          <div data-r>
            <Button asChild size="lg" variant="secondary" style={{ boxShadow: 'var(--shadow-cta)' }}>
              <a href="https://meet.marenostrum.tech/rdv-equipe" target="_blank" rel="noopener noreferrer">
                Prendre rendez-vous
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default OffreIA;