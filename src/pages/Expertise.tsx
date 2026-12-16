import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Lightbulb, Trophy, Route, Handshake, SlidersHorizontal, ShieldCheck, Compass, ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import atelierRose from "@/assets/atelier-rose.jpg";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import yasmine from "@/assets/team/yasmine-arezki.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import schoolIpstCnam from "@/assets/schools/ipst-cnam.png";
import schoolIscom from "@/assets/schools/iscom.png";
import schoolIstef from "@/assets/schools/istef.png";
import schoolYnov from "@/assets/schools/ynov.png";
import schoolEcole3a from "@/assets/schools/ecole-3a.png";
import schoolAuf from "@/assets/schools/auf.png";
import schoolIct from "@/assets/schools/ict.png";
import schoolComue from "@/assets/schools/comue-toulouse.png";
import schoolIcam from "@/assets/schools/icam.png";
import schoolNeoma from "@/assets/schools/neoma.png";
import schoolIcd from "@/assets/schools/icd.png";
import schoolEsct from "@/assets/schools/esct.png";
import schoolEfap from "@/assets/schools/efap.png";
import schoolUsms from "@/assets/schools/logo_usms_v.fw__0.png";
import schoolFabLabMaroc from "@/assets/schools/FablabMaroc.png";
import schoolAccede from "@/assets/schools/accede-mePbbKl0kKFbr3K9.jpg";
import schoolIbnTofail from "@/assets/schools/universite-ibn-tofail-kenitra.png";
import schoolExpertiseFrance from "@/assets/schools/expertise-france-afd.png";
import schoolUtm from "@/assets/schools/universite-toulouse-mirail.png";
import schoolCadiAyyad from "@/assets/schools/universite-cadi-ayyad.png";
import schoolSenghor from "@/assets/schools/universite-senghor.png";
const Expertise = () => {
  const expertiseSchema = [{
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Programme Mare Nostrum Éducation",
    "description": "Formation entrepreneuriale complète pour écoles et universités : ateliers participatifs, fresques collaboratives, hackathons et accompagnement premium. Programme éprouvé avec 17+ projets étudiants accompagnés.",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum",
      "sameAs": "https://www.marenostrum.tech",
      "address": [{
        "@type": "PostalAddress",
        "addressLocality": "Toulouse",
        "addressCountry": "FR"
      }, {
        "@type": "PostalAddress",
        "addressLocality": "Paris",
        "addressCountry": "FR"
      }, {
        "@type": "PostalAddress",
        "addressLocality": "Casablanca",
        "addressCountry": "MA"
      }]
    },
    "educationalLevel": "Higher Education",
    "teaches": ["Entrepreneuriat à impact", "Innovation sociale", "Business model canvas", "Pitch entrepreneurial", "Créativité et design thinking", "Gestion de projet entrepreneurial", "Intelligence collective"],
    "coursePrerequisites": "Aucun prérequis - tous niveaux",
    "numberOfCredits": "Variable selon programme",
    "hasCourseInstance": [{
      "@type": "CourseInstance",
      "name": "La Fresque de l'esprit d'entreprendre",
      "description": "Atelier collaboratif de 3h pour découvrir l'entrepreneuriat de manière ludique",
      "courseMode": "Blended",
      "duration": "PT3H"
    }, {
      "@type": "CourseInstance",
      "name": "L'Atelier des Alliés",
      "description": "Session d'intelligence collective pour développer la créativité entrepreneuriale",
      "courseMode": "Blended",
      "duration": "P1D"
    }, {
      "@type": "CourseInstance",
      "name": "Hackathons & Challenges",
      "description": "Événements intensifs sur 1 à 3 jours pour stimuler l'innovation",
      "courseMode": "On-site",
      "duration": "P3D"
    }, {
      "@type": "CourseInstance",
      "name": "Programme Premium Néo-Entrepreneurs",
      "description": "Accompagnement complet sur plusieurs mois",
      "courseMode": "Blended",
      "duration": "P6M"
    }],
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student",
      "audienceType": "Étudiants écoles de commerce, universités, écoles d'ingénieurs, entrepreneuriat étudiant"
    },
    "keywords": "entrepreneuriat etudiant, education entrepreneuriale, formation entrepreneur etudiant, programme entrepreneuriat ecole, entrepreneuriat universite toulouse"
  }, {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mare Nostrum Éducation",
    "description": "Programmes d'éducation entrepreneuriale pour établissements : ateliers, fresques, cours, hackathons et programmes premium",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum"
    },
    "serviceType": "Éducation Entrepreneuriale",
    "areaServed": [{
      "@type": "Country",
      "name": "France"
    }, {
      "@type": "Country",
      "name": "Maroc"
    }, {
      "@type": "City",
      "name": "Toulouse"
    }, {
      "@type": "City",
      "name": "Paris"
    }, {
      "@type": "City",
      "name": "Casablanca"
    }],
    "offers": [{
      "@type": "Offer",
      "name": "La Fresque de l'esprit d'entreprendre",
      "description": "Atelier collaboratif de 3h pour découvrir l'entrepreneuriat",
      "availability": "https://schema.org/InStock"
    }, {
      "@type": "Offer",
      "name": "L'Atelier des Alliés",
      "description": "Session d'intelligence collective pour développer la créativité entrepreneuriale",
      "availability": "https://schema.org/InStock"
    }, {
      "@type": "Offer",
      "name": "Programme Premium Néo-Entrepreneurs",
      "description": "Accompagnement complet sur plusieurs mois",
      "availability": "https://schema.org/InStock"
    }]
  }];
  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead title="Partenaire stratégique de l'enseignement supérieur | Mare Nostrum" description="Expertise stratégique pour l'enseignement supérieur : concevoir, auditer et déployer vos projets de transformation avec des experts francophones." keywords="expertise stratégique enseignement supérieur, expertise université, accompagnement d'établissement d'enseignement supérieur, ingénierie de financement, innovation pédagogique université, stratégie d'établissement, appel à projets enseignement supérieur francophone, entrepreneuriat étudiant, campus entrepreneurial, renforcement des capacités des universités, agence universitaire de la francophonie" structuredData={expertiseSchema} disableAutoEnhancement />
      <Header />
      <main id="contenu" className="flex-1">

      <PageHero
        size="sm"
        visuel={<HeroPhoto srcs={[formationWorkshop, atelierRose]} />}
        eyebrow="Pôle d'expertise de Mare Nostrum"
        title={
          <>
            <span className="mn-annonce mb-6 block w-fit !text-[14px] !font-medium !tracking-normal normal-case md:mb-8">
              partenaire stratégique des directions d’établissement
            </span>
            <span className="block">Accompagner l'enseignement supérieur en concevant et déployant les transformations dans les établissements</span>
          </>
        }
        subtitle={
          <>
            <span className="block">À vos côtés à chaque étape pour bâtir l'enseignement supérieur de demain.</span>
            <span className="block mt-4">Votre allié stratégique et opérationnel pour réinventer votre établissement</span>
          </>
        }
        ctas={
          <Button asChild size="lg" variant="secondary" className="h-auto w-full whitespace-normal py-3 text-left sm:w-auto">
            <Link to="/contact">
              Présenter mon projet au pôle Expertise de Mare Nostrum
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      {/* Offres : trois colonnes à filets (Vercel)*/}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <div className="mn-eyebrow-turquoise mb-4" data-r>Une expertise transversale, un réseau mobilisable</div>
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-4" data-r>
            Notre intervention est à un niveau stratégique
          </h2>
          <p className="mn-chapo mb-12 md:mb-16" data-r>
            A titre d'exemple, voici des missions que nous avons réalisées.
          </p>

          <div className="mn-grille-filets lg:grid-cols-3" data-r>
            {[
              { Icon: Lightbulb, title: "Du projet au programme : ingénierie de projets et de financement", question: "Comment structurer nos projets, fédérer nos partenaires et démontrer notre impact ?", avez: "Une idée, une priorité ou un guichet de financement, mais pas encore le programme complet.", faisons: ["Note d'opportunité", "Architecture du programme", "Consortium et parties prenantes", "Plan de financement et rédaction du dossier", "Feuille de route et suivi-évaluation"], obtenez: "un dossier solide, un consortium qui tient et un modèle économique pensé pour durer au-delà du premier financement." },
              { Icon: Users, title: "Campus entrepreneurial : entrepreneuriat étudiant et écosystème d'innovation", question: "Comment passer d'initiatives dispersées à une politique d'établissement cohérente ?", avez: "Des initiatives, un FabLab ou un incubateur, mais pas encore de politique d'établissement.", faisons: ["Diagnostic de maturité", "Parcours et dispositifs", "Formation des équipes", "Mesure d'impact", "Partenariats privés et écosystème"], obtenez: "un écosystème entrepreneurial durable, porté par vos équipes." },
              { Icon: Trophy, title: "Démarche qualité : accréditation et reconnaissance des formations", question: "Comment prouver la qualité de nos formations, et la maintenir dans la durée ?", avez: "Des formations et des résultats, mais pas encore la reconnaissance officielle qui les rend visibles, comparables et finançables.", faisons: ["Diagnostic d'écart au référentiel", "Plan d'action qualité", "Ingénierie des formations", "Audit blanc", "Préparation à l'évaluation"], obtenez: "une documentation qualité à jour, des preuves prêtes et des équipes qui abordent l'évaluation sereinement." },
            ].map(({ Icon, title, question, avez, faisons, obtenez }) => (
              <article key={title} className="mn-spot group flex flex-col p-6 md:p-10">
                <Icon className="mb-8 h-7 w-7 text-turquoise transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden="true" />
                <h3 className="mn-titre-carte mb-4 text-foreground">{title}</h3>
                <p className="mb-8 text-muted-foreground">{question}</p>
                <div className="mb-6 border-t border-border pt-5">
                  <p className="mb-1.5 text-sm font-semibold text-foreground">Vous avez</p>
                  <p className="text-sm text-muted-foreground">{avez}</p>
                </div>
                <div className="mb-6 border-t border-border pt-5">
                  <p className="mb-3 text-sm font-semibold text-foreground">Ce que nous faisons</p>
                  <ul className="space-y-2.5">
                    {faisons.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 flex-none text-turquoise" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-auto border-t border-border pt-5 text-sm text-muted-foreground"><span className="font-semibold text-foreground">Ce que vous obtenez :</span> {obtenez}</p>
              </article>
            ))}
          </div>

          <div className="mn-panneau mt-4 p-6 md:p-8" data-r>
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              Votre besoin ne correspond à aucune de ces situations ? Nous construisons nos interventions sur mesure : écrivez-nous à <a href="mailto:expertise@marenostrum.tech" className="font-semibold text-turquoise underline underline-offset-4 hover:opacity-80">expertise@marenostrum.tech</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Le pôle : photo qui s'ouvre, texte à droite, puis encart du réseau */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[18px]" data-r="masque">
              <img loading="lazy" decoding="async" width={628} height={363}
                src={formationWorkshop}
                alt="Formation en salle avec formateur et participants"
                className="h-full w-full object-cover"
              />
            </figure>
            <div>
              <h3 className="mn-titre-section text-foreground mb-8" data-r>Le pôle d'expertise</h3>
              <p className="mn-chapo text-foreground/85 mb-8" data-r>
                Au sein du réseau de Mare Nostrum, j'ai un rôle de facilitatrice : faire en sorte que votre besoin rencontre la bonne personne. Je qualifie votre demande avec vous, je choisis l'expert adéquat, et je veille à la qualité de la mission jusqu'à son terme. Vous avez une seule interlocutrice, du premier échange à la restitution.
              </p>
              <div className="flex items-center gap-4" data-r>
                <img src={yasmine} alt="" loading="lazy" decoding="async" className="h-16 w-16 rounded-full object-cover object-top ring-1 ring-border" />
                <div>
                  <p className="font-semibold text-foreground">Yasmine AREZKI</p>
                  <p className="text-sm text-muted-foreground">Directrice du Pôle d'expertise de Mare Nostrum</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mn-panneau mn-bord-vivant mt-16 p-6 md:mt-24 md:p-10" data-r>
            <p className="mn-chapo !max-w-none text-foreground/85">
              <span className="font-semibold text-foreground">Qui intervient réellement ? Une équipe sur-mesure pour chaque mission</span> Nous mobilisons notre réseau d'intervenants sélectionnés, coordonnés par Mare Nostrum pour répondre à vos enjeux. Dans notre réseau, nous avons un ancien président d'université, une ancienne dirigeante d'école numérique, un enseignant-chercheur en sciences et en gestion ou un ancien dirigeant d'incubateur au sein d'une business school.
            </p>
          </div>

          <div className="mt-10 flex md:justify-center" data-r>
            <Button asChild size="lg" className="h-auto w-full max-w-full whitespace-normal py-3 text-left leading-snug md:w-auto">
              <Link to="/contact">
                Réserver mon échange : 30 minutes pour faire le point sur mon projet et repartir avec une première orientation.
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pourquoi : titre collant à gauche, grille 2×2 à filets, bandeau des pays */}
      <section className="mn-section border-t border-border">
        <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="mn-eyebrow-turquoise mb-4" data-r>Pourquoi choisir Mare Nostrum ?</div>
            <h2 className="mn-titre-section text-foreground" data-r>
              Une capacité d'intervention qui relie stratégie, ingénierie de projet et terrain.
            </h2>
          </div>
          <div>
            <div className="mn-grille-filets md:grid-cols-2" data-r>
              {[
                { Icon: Route, title: "Un interlocuteur unique, de l'idée à l'impact", text: "Diagnostic, conception, financement, consortium, déploiement et suivi-évaluation : nous couvrons toute la chaîne. La stratégie validée au départ est celle qui est mise en œuvre." },
                { Icon: Handshake, title: "Un binôme expert international / expert local", text: "Chaque mission combine une expertise métier et une connaissance fine du contexte. Les coopérations Sud-Sud comptent autant que Nord-Sud." },
                { Icon: SlidersHorizontal, title: "Des méthodes éprouvées, adaptées", text: "Nous ne plaquons pas de modèle : nos dispositifs sont ajustés à vos réglementations, vos ressources et vos priorités, et co-construits avec vos équipes." },
                { Icon: ShieldCheck, title: "Un résultat qui vous appartient", text: "Outils documentés, équipes formées, appropriation vérifiée : l'objectif est votre autonomie, sans dépendance aux experts externes." },
              ].map(({ Icon, title, text }) => (
                <article key={title} className="group p-6 md:p-8 transition-colors duration-300 hover:!bg-[hsl(var(--mn-ivory)/0.04)]">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="mn-titre-carte mb-3 text-foreground">{title}</h3>
                  <p className="text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
            <div className="mn-panneau mt-4 p-6 md:p-8" data-r>
              <p className="text-base md:text-lg text-foreground leading-relaxed">
                Nous intervenons en France, en Belgique, en Andorre, en Égypte, en Tunisie, au Maroc, au Sénégal, au Congo-Brazzaville et au Burkina Faso, et ailleurs dans l'espace francophone selon les besoins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Écoles : mur de tuiles ivoire (logos faits pour fond clair) */}
      <section className="mn-section border-t border-border">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-2 md:items-end">
            <div>
              <div className="mn-eyebrow-turquoise mb-4" data-r>Ecoles et établissements partenaires</div>
              <h2 className="mn-titre-section text-foreground" data-r>Ils nous font confiance</h2>
            </div>
            <p className="mn-chapo md:justify-self-end" data-r>Comme ces établissements, faites appel à Mare Nostrum</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 md:gap-4">
            {[
              { src: schoolIpstCnam, alt: "IPST CNAM" },
              { src: schoolIscom, alt: "ISCOM" },
              { src: schoolIstef, alt: "ISTEF" },
              { src: schoolYnov, alt: "Toulouse Ynov Campus" },
              { src: schoolEcole3a, alt: "Ecole 3A" },
              { src: schoolAuf, alt: "AUF" },
              { src: schoolIct, alt: "ICT - Institut Catholique de Toulouse" },
              { src: schoolComue, alt: "Communauté d'universités de Toulouse" },
              { src: schoolIcam, alt: "ICAM" },
              { src: schoolNeoma, alt: "NEOMA Business School" },
              { src: schoolIcd, alt: "ICD Business School" },
              { src: schoolEsct, alt: "ESCT" },
              { src: schoolEfap, alt: "EFAP" },
              { src: schoolUsms, alt: "USMS" },
              { src: schoolFabLabMaroc, alt: "FabLab Maroc" },
              { src: schoolAccede, alt: "Accede" },
              { src: schoolIbnTofail, alt: "Université Ibn Tofaïl de Kénitra" },
              { src: schoolExpertiseFrance, alt: "Expertise France – Groupe AFD" },
              { src: schoolUtm, alt: "Université Toulouse – Jean Jaurès" },
              { src: schoolCadiAyyad, alt: "Université Cadi Ayyad" },
              { src: schoolSenghor, alt: "Université Senghor" },
            ].map((school) => (
              <li key={school.alt} className="group flex h-24 items-center justify-center rounded-xl bg-ivory p-5 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none" data-r="echelle">
                <img loading="lazy" decoding="async" src={school.src} alt={school.alt} className="max-h-full max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0" />
              </li>
            ))}
          </ul>
          <div className="mn-panneau mt-10 p-6 md:mt-12 md:p-8" data-r>
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              Nous travaillons aussi avec les bailleurs internationaux, les agences de coopération et les collectivités territoriales qui financent ou portent des projets de transformation. Nos méthodes s’appliquent aussi à vos projets. Parlons-en.
            </p>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>;
};

export default Expertise;
