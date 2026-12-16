import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Lightbulb, CheckCircle2, ArrowRight, Clock, Target, Zap } from "lucide-react";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import photoFresque from "@/assets/fresque-1.jpg";
import photoAtelier from "@/assets/formation-workshop.jpg";
import FondPhoto from "@/components/FondPhoto";
import ylookProgramme from "@/assets/ylook-programme.jpg";
import francoFond from "@/assets/francophonie-scientifique.jpg";

const TransformationEntrepreneuriale = () => {
  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Programmes d'Entrepreneuriat pour Écoles",
      "description": "Alternative agile aux dispositifs traditionnels comme Pépite. Programmes sur-mesure pour intégrer l'entrepreneuriat dans votre établissement.",
      "provider": {
        "@type": "Organization",
        "name": "Mare Nostrum",
        "sameAs": "https://www.marenostrum.tech"
      },
      "serviceType": "Formation Entrepreneuriale Établissements",
      "areaServed": ["France", "Maroc"],
      "audience": {
        "@type": "Audience",
        "audienceType": "Directeurs d'écoles, responsables pédagogiques, universités"
      }
    }
  ];

  const faqs = [
    {
      question: "En quoi Mare Nostrum diffère-t-il des dispositifs Pépite ?",
      answer: "Contrairement aux dispositifs institutionnels, nous proposons une approche agile et personnalisée. Nos programmes s'adaptent à votre calendrier académique, vos objectifs pédagogiques et votre budget. Nous intervenons rapidement et offrons un suivi continu."
    },
    {
      question: "Quels types d'établissements accompagnez-vous ?",
      answer: "Nous accompagnons écoles de commerce, universités, écoles d'ingénieurs, IUT, lycées et centres de formation. Nos programmes s'adaptent à tous les niveaux et toutes les filières."
    },
    {
      question: "Comment se déroule la mise en place d'un programme ?",
      answer: "Tout commence par un diagnostic gratuit de 30 minutes pour comprendre vos besoins. Ensuite, nous concevons un programme sur-mesure et le déployons avec votre équipe pédagogique."
    },
    {
      question: "Quel est le délai de mise en place ?",
      answer: "Selon le format choisi, nous pouvons intervenir sous 2 à 4 semaines. Les ateliers ponctuels sont plus rapides à déployer que les programmes semestriels."
    }
  ];

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="Entrepreneuriat en école : programmes | Mare Nostrum"
        description="Intégrez l'entrepreneuriat dans votre école ou université avec des programmes sur mesure. Diagnostic gratuit de 30 minutes."
        keywords="programme entrepreneuriat école, formation entrepreneuriale université, alternative pépite, accompagnement étudiant entrepreneur, sensibilisation entrepreneuriat"
        structuredData={pageSchema}
        faqSchema={faqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      <PageHero
        size="lg"
        fond={ylookProgramme}
        eyebrow="Mare Nostrum pour les Écoles"
        title="Programmes d'Entrepreneuriat pour Écoles"
        subtitle="Une alternative agile aux dispositifs traditionnels. Intégrez l'esprit d'entreprendre dans votre établissement avec des programmes sur-mesure."
        ctas={
          <>
            <Button asChild size="lg" variant="secondary" >
              <Link to="/ecoles/diagnostic-gratuit">
                Demander un diagnostic gratuit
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

      {/* Problématiques : titre collant à gauche, trois lignes à filets à droite */}
      <section className="mn-section pt-8 md:pt-12">
        <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="mn-titre-section text-foreground mb-5" data-r>
              Les défis des établissements aujourd'hui
            </h2>
            <p className="mn-chapo" data-r>
              Vous souhaitez développer la culture entrepreneuriale mais faites face à des contraintes réelles
            </p>
          </div>
          <div className="mn-grille-filets">
            {[
              { Icon: Clock, titre: "Manque de temps", texte: "Les programmes existants sont souvent lourds à mettre en place et difficiles à intégrer dans le calendrier académique" },
              { Icon: Target, titre: "Ressources limitées", texte: "Les contraintes budgétaires et le manque d'expertise interne freinent le développement de programmes ambitieux" },
              { Icon: Zap, titre: "Besoin de flexibilité", texte: "Les dispositifs institutionnels ne s'adaptent pas toujours aux spécificités de votre établissement" },
            ].map(({ Icon, titre, texte }) => (
              <div key={titre} className="group flex gap-5 p-6 md:p-8 transition-colors hover:bg-foreground/[0.03]" data-r>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-2">{titre}</h3>
                  <p className="text-muted-foreground">{texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparatif : tableau de tarification façon Stripe, colonne Mare Nostrum mise en avant */}
      <section className="mn-section border-y border-border bg-foreground/[0.02]">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-5" data-r>
            Notre approche vs. les dispositifs traditionnels
          </h2>
          <p className="mn-chapo mb-12 md:mb-16" data-r>
            Une alternative agile qui s'adapte à vos besoins réels
          </p>

          <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,4fr)] text-sm md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] md:text-base" data-r>
            <div className="p-3 pb-4 font-semibold text-muted-foreground md:p-5">Critère</div>
            <div className="p-3 pb-4 text-center font-semibold text-muted-foreground md:p-5">Dispositifs traditionnels</div>
            <div className="mn-bord-vivant rounded-t-[18px] border-b-0 p-3 pb-4 text-center font-bold text-turquoise md:p-5">Mare Nostrum</div>
            {[
              { critere: "Délai de mise en place", trad: "3-6 mois", mn: "2-4 semaines" },
              { critere: "Personnalisation", trad: "Cadre fixe", mn: "Sur-mesure" },
              { critere: "Formats proposés", trad: "Standardisés", mn: "Modulables" },
              { critere: "Suivi", trad: "Limité", mn: "Continu" },
              { critere: "Interlocuteur", trad: "Multiple", mn: "Unique et dédié" },
            ].map((row, index, tout) => (
              <div key={index} className="contents">
                <div className="border-t border-border p-3 font-medium text-foreground md:p-5">{row.critere}</div>
                <div className="border-t border-border p-3 text-center text-muted-foreground md:p-5">{row.trad}</div>
                <div className={`border-x border-t border-turquoise/30 bg-turquoise/[0.06] p-3 text-center font-semibold text-turquoise md:p-5 ${index === tout.length - 1 ? "rounded-b-[18px] border-b" : ""}`}>{row.mn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formats : bento asymétrique, photos sur les deux grandes cartes */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-5" data-r>
            Des formats adaptés à vos besoins
          </h2>
          <p className="mn-chapo mb-12 md:mb-16" data-r>
            De la sensibilisation à l'accompagnement complet, choisissez le format qui vous convient
          </p>

          <div className="grid gap-4 md:grid-cols-6">
            {[
              { Icon: Lightbulb, titre: "La Fresque de l'esprit d'entreprendre", texte: "Atelier collaboratif de 3h pour sensibiliser un grand nombre d'étudiants de manière ludique.", points: ["30-50 participants", "Format participatif"], place: "md:col-span-4 md:min-h-[420px]", photo: photoFresque },
              { Icon: Users, titre: "Ateliers & Hackathons", texte: "Sessions intensives sur 1 à 3 jours pour développer des projets concrets en équipe.", points: ["Projets concrets", "Jury d'experts"], place: "md:col-span-2" },
              { Icon: GraduationCap, titre: "Programme Premium", texte: "Accompagnement complet sur plusieurs mois pour structurer les projets entrepreneuriaux.", points: ["Suivi personnalisé", "Réseau d'experts"], place: "md:col-span-6 md:min-h-[320px]", photo: photoAtelier },
            ].map(({ Icon, titre, texte, points, place, photo }) => (
              <article key={titre} className={`mn-bento mn-spot group relative flex flex-col overflow-hidden p-6 md:p-8 ${photo ? "mn-zone-sombre" : ""} ${place}`} data-r>
                {photo && (
                  <>
                    <img src={photo} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none" />
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(var(--mn-ink) / 0.1) 0.0%, hsl(var(--mn-ink) / 0.163) 16.7%, hsl(var(--mn-ink) / 0.32) 33.3%, hsl(var(--mn-ink) / 0.525) 50.0%, hsl(var(--mn-ink) / 0.73) 66.7%, hsl(var(--mn-ink) / 0.887) 83.3%, hsl(var(--mn-ink) / 0.95) 100.0%)" }} />
                  </>
                )}
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="relative mt-auto pt-12">
                  <h3 className={`font-bold tracking-tight text-foreground mb-3 ${photo ? "text-2xl md:text-3xl" : "text-xl"}`}>{titre}</h3>
                  <p className="text-muted-foreground mb-5 max-w-xl">{texte}</p>
                  <ul className="flex flex-wrap gap-2">
                    {points.map((p) => (
                      <li key={p} className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.05] px-3 py-1.5 text-sm text-foreground/85">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-turquoise" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel : panneau à bordure vivante */}
      <section className="mn-section relative overflow-hidden pt-0">
        <FondPhoto src={francoFond} cote="plein" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--mn-turquoise) / 0.16), transparent 60%)" }} />
        <div className="mn-cadre relative">
          <div className="mn-bord-vivant mn-spot rounded-[24px] px-6 py-14 md:px-16 md:py-20" data-r>
            <h2 className="mn-titre-section text-foreground max-w-3xl mb-6">
              Prêt à transformer votre établissement ?
            </h2>
            <p className="mn-chapo mb-10">
              Demandez un diagnostic gratuit de 30 minutes pour identifier les meilleures opportunités pour votre établissement.
            </p>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link to="/ecoles/diagnostic-gratuit">
                Demander mon diagnostic gratuit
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

export default TransformationEntrepreneuriale;
