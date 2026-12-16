import FondPhoto from "@/components/FondPhoto";
import photoFond from "@/assets/fresque-1.jpg";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, ArrowRight, Mail, Users, Calendar, BookOpen, Sparkles, Download, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import logo from "@/assets/logo.png";

const KIT_URL = "/kit-adherent-club.pdf";
const SLACK_URL = "https://join.slack.com/t/clubmarenostrum/shared_invite/zt-3k96xxhx1-UjfT8oy4ISyHKScmuqsleg";

const steps = [
  {
    icon: Download,
    title: "Kit de bienvenue",
    desc: "Télécharge le kit joint : il présente l'espace d'échanges, la veille d'opportunités et la prise de rendez-vous « visio galère ».",
  },
  {
    icon: Users,
    title: "Rejoindre l'espace digital",
    desc: "Inscris-toi sur notre Slack privé pour commencer à échanger avec la communauté dès maintenant.",
  },
  {
    icon: Calendar,
    title: "Première session collective",
    desc: "Tu recevras le lien pour la prochaine session. Prépare tes questions - c'est là que tout commence.",
  },
];

const BienvenuClub = () => {
  const isFree = useSearchParams()[0].get("offre") === "freemium";

  return (
    <>
      <SEOHead
        title="Bienvenue au Club | Mare Nostrum"
        description="Félicitations, tu fais partie du Club Mare Nostrum."
        noindex={true}
      />
      <div className="min-h-dvh flex flex-col">
        <Header />

        <main id="contenu" className="flex-1">

          {/* ── Hero : faisceaux, coche, citation ─────────────── */}
          <section className="relative overflow-hidden -mt-24 md:-mt-28 pt-24 md:pt-28">
            <FondPhoto src={photoFond} cote="droite" />
            <div className="mn-fond-heros" aria-hidden="true">
              <span className="mn-faisceau" style={{ left: "15%" }} />
              <span className="mn-faisceau" style={{ left: "55%" }} />
            </div>
            <div className="mn-cadre relative z-10 pt-16 pb-12 md:pt-28 md:pb-16">
              <div className="max-w-3xl">
                <div className="mn-entree mb-8 flex items-center gap-4" style={{ ["--i" as string]: 0 }}>
                  <div className="relative">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-turquoise/15 ring-1 ring-turquoise/30">
                      <CheckCircle2 className="h-8 w-8 text-turquoise" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <Sparkles className="absolute -top-1 -right-1 h-5 w-5 text-turquoise animate-pulse motion-reduce:animate-none" aria-hidden="true" />
                  </div>
                  {!isFree && (
                    <p className="mn-annonce">
                      Paiement confirmé
                    </p>
                  )}
                </div>

                <h1 className="mn-titre-heros text-foreground mb-6 md:mb-8 mn-entree" style={{ ["--i" as string]: 1 }}>
                  Bienvenue au Club<br /><span className="text-turquoise">Mare Nostrum</span>
                </h1>

                <p className="mn-chapo mn-entree mb-10" style={{ ["--i" as string]: 2 }}>
                  Nous sommes ravis de vous compter parmi nos abonnés.
                  Voici vos prochaines étapes pour intégrer la communauté.
                </p>

                <figure className="mn-entree border-l-2 border-turquoise pl-6" style={{ ["--i" as string]: 3 }}>
                  <blockquote className="relative text-xl md:text-2xl font-semibold leading-snug tracking-tight text-foreground">
                    <span className="mn-guillemet-suspendu">"</span>L'entrepreneuriat est un sport d'équipe. Tu viens de choisir la bonne équipe."
                  </blockquote>
                  <figcaption className="text-sm text-foreground/60 mt-3">- L'équipe Mare Nostrum</figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* ── Étapes : grille à filets, numéros ─────────────── */}
          <section className="mn-section-serree">
            <div className="mn-cadre">
              <h2 className="mn-eyebrow-turquoise mb-6" data-r>
                Par où commencer
              </h2>
              <ol className="mn-grille-filets md:grid-cols-3 mb-14">
                {steps.map(({ icon: Icon, title, desc }, i) => (
                  <li key={i} className="mn-spot group flex flex-col gap-5 p-6 md:p-8" data-r>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-foreground/65" aria-hidden="true">0{i + 1}</span>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-foreground mb-2">
                        <span className="sr-only">0{i + 1}. </span>
                        {title}
                      </p>
                      <p className="text-foreground/70 leading-relaxed">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* ── CTAs principaux ─────────────────────────────── */}
              <div className="grid gap-4 md:grid-cols-2">
                <a
                  href={SLACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-bento mn-spot group flex items-center gap-4 p-6 md:p-8 !border-turquoise/40"
                  data-r
                >
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-turquoise text-nuit">
                    <MessageSquare className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-left">
                    <span className="block font-bold text-lg text-foreground">Rejoindre l'espace digital du Club</span>
                    <span className="block text-sm text-foreground/70 mt-0.5">Commence à échanger avec la communauté sur Slack</span>
                  </span>
                  <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                </a>

                <a
                  href={KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-bento mn-spot group flex items-center gap-4 p-6 md:p-8"
                  data-r
                >
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25">
                    <Download className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-left">
                    <span className="block font-bold text-lg text-foreground">Télécharger le kit de bienvenue</span>
                    <span className="block text-sm text-foreground/70 mt-0.5">Guide pratique : fonctionnement du Club, espace digital, rendez-vous</span>
                  </span>
                  <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                </a>
              </div>

              {/* Secondaires */}
              <div className="mn-cta-row mt-8" data-r>
                <Button asChild variant="verre" size="lg" className="w-full sm:w-auto">
                  <Link to="/blog">
                    <BookOpen aria-hidden="true" />
                    Explorer le blog
                  </Link>
                </Button>
                <Button asChild variant="verre" size="lg" className="w-full sm:w-auto">
                  <Link to="/contact">
                    Une question ? Contactez-nous
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              {/* Note équipe */}
              <div className="mt-16 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between" data-r>
                <p className="max-w-xl text-foreground/70 leading-relaxed">
                  N'hésitez pas à nous solliciter via la messagerie interne pour toute question.<br />
                  Au plaisir de vous retrouver très bientôt - <strong className="text-foreground">L'équipe Mare Nostrum</strong>
                </p>
                <span className="flex h-14 w-fit items-center rounded-xl bg-ivory px-4">
                  <img src={logo} alt="Mare Nostrum" className="h-8" />
                </span>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BienvenuClub;
