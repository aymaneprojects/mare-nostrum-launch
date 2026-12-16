import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Lightbulb, Trophy, BookOpen, Network, Monitor, BrainCircuit, Bot, Target, ArrowRight, CheckCircle2, ShieldCheck, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import TestimonialCard from "@/components/TestimonialCard";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import ylookProgramme from "@/assets/ylook-programme.jpg";
import formationWorkshop from "@/assets/formation-workshop.jpg";
import qualiopiLogo from "@/assets/qualiopi-logo.png";
import qualiopiOfficialLogo from "@/assets/qualiopi-logo-officiel.jpg";
import fresque1Img from "@/assets/fresque-1.jpg";
import iscomChallenge from "@/assets/iscom-startup-challenge.jpeg";
import fresqueDoctorant from "@/assets/fresque-doctorant.jpg";
import schoolIpstCnam from "@/assets/schools/ipst-cnam.png";
import schoolIscom from "@/assets/schools/iscom.png";
import schoolIstef from "@/assets/schools/istef.png";
import schoolYnov from "@/assets/schools/ynov.png";
import schoolEcole3a from "@/assets/schools/ecole-3a.png";
import schoolAuf from "@/assets/schools/auf.png";
import schoolIct from "@/assets/schools/ict.png";
import schoolComue from "@/assets/schools/comue-toulouse.png";
import schoolInpN7 from "@/assets/schools/inp-n7.png";
import schoolIcam from "@/assets/schools/icam.png";
import schoolNeoma from "@/assets/schools/neoma.png";
import schoolIcd from "@/assets/schools/icd.png";
import schoolEsct from "@/assets/schools/esct.png";
import schoolEfap from "@/assets/schools/efap.png";
const Education = () => {
  const educationSchema = [{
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
  const educationFaqs = [{
    question: "Faut-il un diplôme ou une expérience préalable ?",
    answer: "Aucun diplôme n'est exigé pour l'ensemble de nos formations. Les prérequis sont propres à chaque formation et figurent dans le programme détaillé : certaines s'adressent à des porteurs de projet ayant une idée à valider, d'autres à des dirigeants déjà en activité. En cas de doute, un entretien préalable permet de vérifier avec vous que la formation correspond à votre situation."
  }, {
    question: "Combien de temps dure une formation ?",
    answer: "Les formations de notre catalogue durent de 20 à 55 heures selon le programme, réparties sur plusieurs semaines pour rester compatibles avec une activité professionnelle. Nos interventions auprès des établissements et des entreprises vont, elles, de l'atelier de 3 heures au dispositif de plusieurs mois. La durée exacte est indiquée dans chaque programme détaillé."
  }, {
    question: "Où se déroulent les formations, et existe-t-il des formats à distance ?",
    answer: "Nos formations se déroulent principalement en présentiel à Toulouse, et nous intervenons également à Paris, à Casablanca et dans l'espace francophone. Certains programmes sont proposés en format hybride, associant séances en présentiel et modules à distance. La modalité de chaque formation (présentiel, distanciel ou hybride) est précisée dans son programme détaillé."
  }, {
    question: "Quels sont les délais pour s'inscrire ?",
    answer: "Le délai d'accès est de 15 jours ouvrés entre la validation de votre inscription et l'entrée en formation. Ce délai peut être allongé lorsqu'un financement externe doit être instruit, notamment auprès d'un OPCO. Nous vous indiquons le calendrier applicable dès le premier échange."
  }, {
    question: "Combien coûte une formation et comment la financer ?",
    answer: "Le tarif est indiqué dans le programme détaillé de chaque formation et repris dans la proposition qui vous est adressée. Nos formations sont exonérées de TVA en application de l'article 261-4-4° a du Code général des impôts. Mare Nostrum étant un organisme de formation certifié Qualiopi, des financements de la formation professionnelle sont mobilisables selon votre statut : nous consulter pour identifier le circuit adapté et monter le dossier."
  }, {
    question: "Je suis en situation de handicap : comment se passe l'adaptation ?",
    answer: "Toutes les formations dispensées par Mare Nostrum sont accessibles aux personnes en situation de handicap. Un référent handicap est à votre disposition pour étudier avec vous les aménagements nécessaires, en amont de votre inscription, et vous orienter le cas échéant vers les acteurs spécialisés. Vous pouvez le contacter à handicap@marenostrum.tech."
  }, {
    question: "Comment se déroule une formation, et que reçoit-on à la fin ?",
    answer: "Nos formations reposent sur des méthodes actives : apports structurés, travail sur votre propre projet, mises en situation et échanges entre pairs, animés par des praticiens. Vos acquis sont évalués tout au long du parcours et en fin de formation, au regard des objectifs annoncés dans le programme. À l'issue, vous recevez une attestation de fin de formation mentionnant les objectifs visés et les résultats de l'évaluation."
  }, {
    question: "Quels résultats obtenez-vous auprès de vos participants ?",
    answer: "Nous avons accompagné plus de 95 projets entrepreneuriaux et dispensé 544 heures de formation ; 55 % des néo-entrepreneurs accompagnés se rémunèrent dans les deux ans. Notre centre de formation ayant été certifié Qualiopi le 1er septembre 2026, les indicateurs de résultats propres aux formations de notre catalogue (taux de satisfaction, d'assiduité et d'atteinte des objectifs) seront publiés sur cette page au plus tard le 30 juin 2027."
  }, {
    question: "Que signifie la certification Qualiopi ?",
    answer: "Qualiopi est la marque de certification nationale attestant de la qualité du processus mis en œuvre par les organismes de formation. Elle est délivrée après audit par un organisme accrédité et conditionne l'accès aux financements publics et mutualisés de la formation professionnelle. La mention réglementaire est la suivante : « La certification qualité a été délivrée au titre de la catégorie d'action suivante : ACTIONS DE FORMATION. »"
  }, {
    question: "Vous accompagnez aussi les établissements et les entreprises : comment fonctionnez-vous ?",
    answer: "Tout commence par un échange de cadrage : vos objectifs, vos publics, votre calendrier et votre budget. Nous vous adressons ensuite une proposition sur mesure, de l'atelier de 3 heures au dispositif de plusieurs mois, en présentiel ou à distance, en France comme dans l'espace francophone. La mise en œuvre est formalisée par une convention de formation et pilotée par un interlocuteur unique."
  }, {
    question: "Le centre de formation Mare Nostrum est-il déclaré en France ?",
    answer: "Oui, Mare Nostrum est un organisme de formation déclaré en France et enregistré sous le numéro 76311216831 : cet enregistrement ne vaut pas agrément de l'Etat."
  }];
  const offres = [
    { badge: "NUMÉRIQUE / IA", Icon: BrainCircuit, title: "Initiation à l'intelligence artificielle", desc: "Une journée d'initiation pour comprendre l'IA, démêler le vrai du faux et apprendre à l'utiliser utilement, prudemment et sans jargon technique.", points: ["Tout public · 12 participants maximum", "7 h · classe virtuelle synchrone", "Pratique, usage responsable et premiers cas d'usage"], href: "/initiation-ia", vedette: true },
    { badge: "NUMÉRIQUE / IA", Icon: Bot, title: "Concevoir son agent IA marketing", desc: "En deux modules, concevez, construisez et mettez en service un agent IA pour votre marketing, appliqué à votre propre cas.", points: ["Marketing, communication et dirigeants de TPE-PME", "44 h · 100 % à distance", "Un agent fonctionnel, avec validation humaine"], href: "/agent-ia-marketing" },
    { badge: "NUMÉRIQUE / IA", Icon: BrainCircuit, title: "Les enjeux de l'intelligence artificielle pour les dirigeants", desc: "Une formation pour comprendre ce que l'IA change pour votre organisation, en peser les opportunités et les risques, et poser les bases d'une charte IA responsable.", points: ["Dirigeants, COMEX, CODIR · 12 participants maximum", "10 h · 1 journée + ½ journée, avec intersession", "Gouvernance, cadre réglementaire et charte IA co-construite"], href: "/enjeux-ia" },
    { badge: "NUMÉRIQUE / IA", Icon: Target, title: "Utiliser l'IA dans la conduite de projets", desc: "Une formation en situation de travail pour intégrer l'IA dans vos projets réels : produire vos livrables, les vérifier et capitaliser vos usages, de façon fiable et responsable.", points: ["Chefs de projet · formation individuelle", "35 h · en situation de travail (AFEST) sur 3 à 5 semaines", "Sur votre projet réel, avec vos outils d'IA"], href: "/utiliser-ia-conduite-projets" },
    { badge: "ENTREPRENEURIAT", Icon: Users, title: "Mastermind néo-entrepreneurs", desc: "Parcours de 12 mois en petit groupe pour résoudre ses problématiques de jeune dirigeant par le codéveloppement, avec un entrepreneur invité à chaque session.", points: ["Créateurs et repreneurs d'entreprise", "56 h · 10 participants max · Toulouse", "Codéveloppement et mentorat individuel"], href: "/mastermind" },
    { badge: "ENTREPRENEURIAT", Icon: Monitor, title: "Mastermind digital", desc: "La version 100 % en ligne du Mastermind pour les jeunes créateurs de l'espace francophone, avec des groupes constitués par fuseau horaire.", points: ["Étudiants et jeunes diplômés ayant créé leur entreprise", "39 h · 100 % à distance", "Tarif adapté au pays de résidence"], href: "/mastermind-digital" },
    { badge: "GESTION DE PROJET", Icon: Users, title: "L'Atelier des Alliés", desc: "Session d'intelligence collective pour développer la créativité et l'esprit d'équipe autour de projets entrepreneuriaux concrets.", points: ["Co-création et collaboration", "Méthodes d'innovation", "15-25 participants"] },
    { badge: "ENTREPRENEURIAT", Icon: GraduationCap, title: "Programme Niteo", desc: "Accompagnement complet sur 2 mois pour faciliter l'insertion de vos étudiants dans l'écosystème entrepreneuriat.", points: ["Programme clé en main", "Pédagogie éprouvée", "Écosystème de partenaires mobilisées"] },
    { badge: "PÉDAGOGIE", Icon: Lightbulb, title: "La Fresque de l'esprit d'entreprendre", desc: "Atelier collaboratif de 3h pour découvrir l'entrepreneuriat de manière ludique et engageante. Idéal pour sensibiliser un grand nombre d'étudiants.", points: ["Tous niveaux (licence, master, doctorat)", "10 à 80 participants", "Réseaux de formateurs agrées"] },
    { badge: "PEDAGOGIE", Icon: Network, title: "Matinale de la pédagogie entrepreneuriale", desc: "Intégrez un réseau d'établissements et partagez les meilleures pratiques en pédagogie entrepreneuriale avec vos pairs.", points: ["Veille nationale et francophone", "Partage d'expériences entre pairs", "Sur invitation"] },
    { badge: "INNOVATION", Icon: Trophy, title: "Hackathons & Challenges", desc: "Événements sur-mesure pour stimuler l'innovation et développer des projets entrepreneuriaux en équipe sur 1 à 5 jours.", points: ["Format intensif et structuré", "Mobilisation d'intervenants et de jury", "Projets concrets (fictifs ou réels)"] },
    { badge: "TOUTES DISCIPLINES", Icon: BookOpen, title: "Cours professionnalisants", desc: "Interventions pédagogiques personnalisées sur des thématiques entrepreneuriales spécifiques (stratégie d'entreprise, business plan...).", points: ["Contenu adapté à votre syllabus", "Portage d'intervenants professionnels", "Organisme de formation déclaré"] },
  ];
  const ecoles = [
    { src: schoolIpstCnam, alt: "IPST CNAM" },
    { src: schoolIscom, alt: "ISCOM" },
    { src: schoolIstef, alt: "ISTEF" },
    { src: schoolYnov, alt: "Toulouse Ynov Campus" },
    { src: schoolEcole3a, alt: "Ecole 3A" },
    { src: schoolAuf, alt: "AUF" },
    { src: schoolIct, alt: "ICT - Institut Catholique de Toulouse" },
    { src: schoolComue, alt: "Communauté d'universités de Toulouse" },
    { src: schoolInpN7, alt: "Toulouse INP N7" },
    { src: schoolIcam, alt: "ICAM" },
    { src: schoolNeoma, alt: "NEOMA Business School" },
    { src: schoolIcd, alt: "ICD Business School" },
    { src: schoolEsct, alt: "ESCT" },
    { src: schoolEfap, alt: "EFAP" },
  ];

  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead title="Formation entrepreneuriat Toulouse, Qualiopi | Mare Nostrum" description="Organisme de formation certifié Qualiopi à Toulouse : entrepreneuriat, pilotage d'entreprise et IA. Financements de formation mobilisables." keywords="formation entrepreneuriat toulouse, formation création entreprise toulouse, formation IA toulouse, education entrepreneuriale toulouse, entrepreneuriat etudiant, entrepreneuriat etudiant toulouse, formation entrepreneuriat etudiant, programmes ecoles entrepreneuriat, ateliers entrepreneuriat toulouse, hackathon entrepreneuriat etudiant, enseignement superieur toulouse, Niteo, programme Niteo, fresque entrepreneuriat, entrepreneuriat afrique, formation entrepreneur etudiant, entrepreneuriat universite, entrepreneuriat ecole de commerce" structuredData={educationSchema} faqSchema={educationFaqs}  />
      <Header />
      <main id="contenu" className="flex-1">

      {/* ── 1. Héros ── */}
      <PageHero
        size="sm"
        eyebrow="Centre de formation de Mare Nostrum"
        title="Se former pour créer, diriger et faire grandir son entreprise."
        subtitle="Organisme de formation certifié Qualiopi, basé à Toulouse et actif dans l'espace francophone. Nous formons celles et ceux qui entreprennent, et les organisations qui les accompagnent."
        ctas={
          <div className="flex w-full flex-col items-stretch gap-6 sm:w-auto sm:flex-row sm:items-center sm:gap-8">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">
                Exprimer mon besoin de formation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <div className="flex-none self-start rounded-xl bg-ivory p-3 sm:self-auto">
              <img
                src={qualiopiOfficialLogo}
                alt="Qualiopi – processus certifié"
                width={634}
                height={339}
                className="h-16 md:h-20 w-auto"
              />
            </div>
          </div>
        }
      />

      {/* ── 2. Mentions de certification : bandeau à filets ── */}
      <section className="border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre grid gap-3 py-6 md:grid-cols-2 md:gap-10">
          <p className="flex items-start gap-3 text-sm md:text-[15px] font-medium text-foreground/85" data-r>
            <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-turquoise" aria-hidden="true" />
            <span>Organisme de formation enregistré sous le numéro 76311216831 : cet enregistrement ne vaut pas agrément de l'État.</span>
          </p>
          <p className="flex items-start gap-3 text-sm md:text-[15px] font-medium text-foreground/85 md:border-l md:border-border md:pl-10" data-r>
            <Award className="mt-0.5 h-5 w-5 flex-none text-turquoise" aria-hidden="true" />
            <span>La certification qualité Qualiopi a été délivrée au titre de la catégorie d'action suivante : actions de formation.</span>
          </p>
        </div>
      </section>

      {/* ── 3. Trois portes d'entrée : titre collant à gauche, liste à filets à droite ── */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="mn-eyebrow-turquoise mb-4" data-r>À qui s'adressent nos formations ?</div>
              <h2 className="mn-titre-section !text-[clamp(28px,14px+2vw,40px)] text-foreground" data-r>
                Trois portes d'entrée, une même exigence : des formateurs praticiens et un accompagnement individualisé.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {[
              { Icon: Lightbulb, titre: "Je veux me former", texte: "Demandeurs d'emploi, salariés, personnes en reconversion : Vous voulez acquérir une compétence qui compte sur le marché du travail, ou préparer un changement de trajectoire. Nos formations courtes vous donnent des acquis immédiatement mobilisables." },
              { Icon: Users, titre: "Je crée ou je dirige mon entreprise", texte: "Porteurs de projet, créateurs, dirigeants de TPE : Vous portez un projet ou vous dirigez une entreprise, souvent seul·e face aux décisions. Nos formats vous apportent une méthode, un cadre et un collectif de pairs." },
              { Icon: Trophy, titre: "Je forme mes équipes ou des publics divers", texte: "Entreprises, collectivités, universités, écoles, associations : Vous voulez développer les compétences entrepreneuriales ou managériales de vos collaborateurs, vos publics ou vos adhérents. Nous concevons et animons des dispositifs sur mesure." },
            ].map(({ Icon, titre, texte }) => (
              <div key={titre} className="group flex gap-5 py-8 md:gap-8 md:py-10" data-r>
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="mn-titre-carte text-foreground mb-3">{titre}</h3>
                  <p className="text-muted-foreground leading-relaxed">{texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Équipe pédagogique : photo qui s'ouvre + panneau ── */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8">
            <figure className="relative min-h-[280px] overflow-hidden rounded-[18px] lg:col-span-3" data-r="masque">
              <img
                src={formationWorkshop}
                width={628} height={363} loading="lazy"
                alt="Formation en salle avec formateur et participants"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div className="mn-bord-vivant flex flex-col justify-center rounded-[20px] p-8 md:p-10 lg:col-span-2" data-r>
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25">
                <Users className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mn-titre-carte text-foreground mb-4">L'équipe pédagogique</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Derrière chaque formation, des praticiens. Nos formateurs dirigent, accompagnent et enseignent : ils transmettent ce qu'ils font. Ils ont été soigneusement sélectionnés par notre entreprise-école.
              </p>
              <p className="font-bold text-foreground">Julienne MUKABUCYANA</p>
              <p className="text-sm text-muted-foreground">Directrice du Centre de formation de Mare Nostrum</p>
            </div>
          </div>

          <div className="mt-10 md:mt-12" data-r>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/contact">
                Se pré-inscrire à une formation
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 5. Catalogue : bento de formations ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <div className="mn-eyebrow-turquoise mb-4" data-r>Les formations certifiées en conformité avec Qualiopi</div>
              <h2 className="mn-titre-section text-foreground" data-r>
                Ce que propose le centre de formation de Mare Nostrum
              </h2>
            </div>
            <p className="mn-chapo" data-r>
              Mare Nostrum forme celles et ceux qui entreprennent, que ce soit pour créer leur entreprise ou pour innover au sein de leur organisation. Nos formations couvrent l'entrepreneuriat, l'intrapreneuriat, le numérique et l'intelligence artificielle, toujours avec un même cap : transformer les idées en projets concrets.
            </p>
          </div>

          <div className="mn-panneau mb-10 px-5 py-4 md:mb-12 md:px-7" data-r>
            <p className="text-foreground/90 font-medium">
              D'autres formations seront annoncées sur cette page. Pour être informé·e de l'ouverture des sessions, <Link to="/contact" className="mn-link-u text-turquoise font-semibold">cliquez ici</Link>.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {offres.map(({ badge, Icon, title, desc, points, href, vedette }) => (
              <article
                key={title}
                className={`${vedette ? "mn-bord-vivant rounded-[18px]" : "mn-bento"} mn-spot group flex flex-col p-7 md:p-8`}
                data-r
              >
                <div className="mb-8 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-md border border-border bg-[hsl(var(--mn-ivory)/0.05)] px-2.5 py-1 text-xs font-bold tracking-wide text-foreground/80">
                    {badge}
                  </span>
                </div>
                <h3 className="mn-titre-carte text-foreground mb-3">{title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-turquoise" aria-hidden="true" />
                      <span className="text-sm text-muted-foreground">{p}</span>
                    </li>
                  ))}
                </ul>
                {href && (
                  <div className="mt-auto">
                    <Button asChild variant="verre" className="w-full">
                      <Link to={href}>
                        Accéder à la fiche détaillée
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Financement : panneau, tuile ivoire pour le logo ── */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <div className="mn-panneau relative overflow-hidden p-8 md:p-14" data-r>
            <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ background: "radial-gradient(ellipse 50% 70% at 90% 0%, hsl(var(--mn-turquoise) / 0.14), transparent 70%)" }} />
            <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="mn-eyebrow-turquoise mb-4">Financement</div>
                <h2 className="mn-titre-section text-foreground mb-8">
                  Financer votre formation
                </h2>
                <div className="inline-block rounded-xl bg-ivory p-4">
                  <img src={qualiopiLogo} alt="Logo Qualiopi" width={317} height={170} loading="lazy" className="h-20 md:h-28 w-auto" />
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="mn-chapo !max-w-none text-foreground/85 mb-8">
                  Mare Nostrum est un organisme de formation déclaré auprès de la DREETS Occitanie. La certification qualité Qualiopi a été délivrée au titre de la catégorie d'action suivante : actions de formation. À ce titre, des financements de la formation professionnelle sont mobilisables : prise en charge par votre OPCO, financement par votre employeur, dispositifs publics et cofinancements. Chaque situation est différente. Nous vous aidons à identifier le circuit adapté à votre statut et à monter le dossier. Contacter la directrice du centre de formation.
                </p>
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link to="/contact">
                    Nous consulter sur le financement
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Établissements : titre collant, enjeux à filets ── */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="mn-eyebrow-turquoise mb-4" data-r>Les dispositifs pour les établissements</div>
              <h2 className="mn-titre-section !text-[clamp(28px,14px+2vw,40px)] text-foreground mb-6" data-r>
                Les interventions dans l'enseignement supérieur
              </h2>
              <p className="mn-chapo" data-r>
                Un réseau d'intervenants mobilisables pour vos modules, de 3 heures à 100 heures, en France et dans l'espace francophone, en présentiel et en distanciel
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h3 className="mn-titre-carte text-foreground mb-6" data-r>
              Vos enjeux
            </h3>
            <div className="divide-y divide-border border-y border-border">
              {[
                { t: "Transformation pédagogique :", d: " innover dans vos méthodes et intégrer le numérique pour former celles et ceux qui entreprendront demain." },
                { t: "Attractivité et engagement :", d: " différencier votre offre et engager vos publics dans des projets concrets." },
                { t: "Soutenabilité budgétaire :", d: " optimiser vos ressources dans le respect de vos contraintes réglementaires." },
              ].map(({ t, d }) => (
                <div key={t} className="flex items-start gap-4 py-7 md:py-8" data-r>
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-turquoise" aria-hidden="true" />
                  <p className="text-muted-foreground text-lg leading-relaxed"><strong className="text-foreground">{t}</strong>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Résultats : chiffres géants dans une grille à filets ── */}
      <section className="relative overflow-hidden border-y border-border bg-[hsl(var(--mn-ink))] mn-section-serree">
        <div className="mn-fond-heros opacity-70" aria-hidden="true" />
        <div className="mn-cadre relative z-10">
          <div className="mn-eyebrow-turquoise mb-4" data-r>Ils nous font confiance</div>
          <h2 className="mn-titre-section text-foreground mb-12 md:mb-16" data-r>
            Résultats & preuve sociale
          </h2>
          <div className="mn-grille-filets md:grid-cols-3" data-r>
            {[
              { n: "95+", a: "projets étudiants", b: "accompagnés" },
              { n: "544h", a: "de formation", b: "dispensées" },
              { n: "55%", a: "des néo-entrepreneurs", b: "se rémunèrent dans les 2 ans" },
            ].map(({ n, a, b }) => (
              <div key={n} className="p-8 md:p-12">
                <div className="mn-chiffre mb-5" data-compte>{n}</div>
                <div className="text-lg font-medium text-foreground">{a}</div>
                <div className="text-muted-foreground">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Exemples d'actions : bento photo asymétrique ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <div className="mn-eyebrow-turquoise mb-4" data-r>Retours d'expérience</div>
              <h2 className="mn-titre-section text-foreground" data-r>
                Exemples de nos actions
              </h2>
            </div>
            <p className="mn-chapo" data-r>
              Nos programmes en action dans les établissements partenaires
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-6 md:auto-rows-[260px]">
            {[
              { src: ylookProgramme, w: 1920, h: 1279, alt: "Programme Ylook - Ynov Campus Toulouse", titre: "Programme Ylook - Ynov Campus Toulouse", texte: "Accompagnement étudiant au sein de l'école Ynov Campus Toulouse dans le cadre du programme Ylook", place: "md:col-span-4 md:row-span-2 min-h-[320px]" },
              { src: fresque1Img, w: 996, h: 812, alt: "Fresque organisée pour 80 personnes dans un établissement", titre: "Fresque collaborative", texte: "Fresque organisée pour 80 personnes dans un établissement", place: "md:col-span-2 min-h-[260px]" },
              { src: iscomChallenge, w: 1920, h: 1440, alt: "ISCOM Startup Challenge - Réfléchir vite pour répondre à la problématique donnée", titre: "ISCOM Startup Challenge", texte: "Réfléchir vite pour répondre à la problématique donnée", place: "md:col-span-2 min-h-[260px]" },
              { src: fresqueDoctorant, w: 1672, h: 1000, alt: "Fresque de l'esprit d'entreprendre adaptée aux doctorants", titre: "Fresque de l'esprit d'entreprendre", texte: "Fresque de l'esprit d'entreprendre adaptée aux doctorants", place: "md:col-span-6 min-h-[260px]" },
            ].map(({ src, w, h, alt, titre, texte, place }) => (
              <figure key={titre} className={`group relative overflow-hidden rounded-[18px] border border-border ${place}`} data-r="echelle">
                <img src={src} width={w} height={h} loading="lazy" alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none" />
                <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(var(--mn-ink) / 0.15) 0%, hsl(var(--mn-ink) / 0.78) 55%, hsl(var(--mn-ink) / 0.97) 100%)" }} />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="mn-titre-carte text-foreground mb-2">{titre}</h3>
                  <p className="max-w-xl text-sm md:text-base text-foreground/80">{texte}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Écoles partenaires : grille de tuiles ivoire ── */}
      <section className="mn-section-serree border-y border-border">
        <div className="mn-cadre">
          <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <div className="mn-eyebrow-turquoise mb-4" data-r>Ecoles et établissements partenaires</div>
              <h2 className="mn-titre-section text-foreground" data-r>
                Ils nous font confiance
              </h2>
            </div>
            <p className="mn-chapo" data-r>
              Comme ces organisations, faites appel au réseau d'intervenants et formateurs de Mare Nostrum
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 md:gap-4">
            {ecoles.map((school) => (
              <li key={school.alt} className="flex h-24 items-center justify-center rounded-xl bg-ivory p-4 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none" data-r>
                <img src={school.src} alt={school.alt} width={160} height={80} loading="lazy" className="max-h-full max-w-full object-contain grayscale transition-[filter] duration-300 hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 11. Témoignages : mur en colonnes décalées ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mn-eyebrow-turquoise mb-4" data-r>Témoignages</div>
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Que disent nos clients de notre centre de formation ?
          </h2>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
            <div className="[&>*]:h-full"><TestimonialCard text="Être ici aux côtés de l'ensemble des porteurs de projet, pour moi, c'était important. Parce que ce sont des jeunes audacieux, persévérants, et parce qu'on a besoin d'un entrepreneuriat qui est en capacité de pouvoir changer le monde. Ils mettent leurs convictions au service de solutions. Ce sont des solutions concrètes et performantes. Faites leur confiance, aidez-les, accompagnez-les !" author="Nadia Pellefigue" role="Vice-présidente de la Région Occitanie" /></div>
            <div className="grid gap-4">
              <TestimonialCard text="Quelque chose qui était présent à chaque instant (du Programme) c'est l'échange d'expérience et d'opinion. Ce qui permettait un retour permanent, constructif et pointilleux tout ça dans la bienveillance et la bonne humeur" author="Annabel" role="Étudiante et néo-entrepreneure accompagnée" organization="2024" />
              <TestimonialCard text="Un acteur efficace, engagé et authentique, qui accompagne réellement les établissements dans leur transformation." author="Géraldine Le Caer" role="Directrice d'établissement partenaire" />
            </div>
          </div>
        </div>
      </section>

      <FAQSection title="Questions fréquentes" faqs={educationFaqs} />

      {/* ── 12. Appel final : trois entrées dans un bento sur fond à faisceaux ── */}
      <section className="relative overflow-hidden mn-section">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
            <h2 className="mn-titre-heros text-foreground mb-6 break-words" data-r>
              Se former pour entreprendre, ou former ceux qui entreprennent
            </h2>
            <p className="mn-chapo mx-auto" data-r>
              Choisissez l'entrée qui vous convient
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="mn-bento mn-spot flex flex-col p-8" data-r>
              <h3 className="mn-titre-carte text-foreground mb-4">Responsable pédagogique ?</h3>
              <p className="text-muted-foreground mb-8">
                Planifions un rendez-vous pour discuter de vos besoins
              </p>
              <Button asChild variant="secondary" className="mt-auto w-full">
                <a href="https://meet.marenostrum.tech/rdv-equipe" target="_blank" rel="noopener noreferrer">
                  Planifier un rendez-vous
                </a>
              </Button>
            </div>
            <div className="mn-bento mn-spot flex flex-col p-8" data-r>
              <h3 className="mn-titre-carte text-foreground mb-4">Appel d'offres en cours ?</h3>
              <p className="text-muted-foreground mb-8">
                Envoyez-nous votre brief pour une réponse personnalisée
              </p>
              <Button asChild variant="secondary" className="mt-auto w-full">
                <Link to="/contact">
                  Nous envoyer un brief
                </Link>
              </Button>
            </div>
            <div className="mn-bento mn-spot flex flex-col p-8" data-r>
              <h3 className="mn-titre-carte text-foreground mb-4">Vous voulez vous former ?</h3>
              <p className="text-muted-foreground mb-8">
                Découvrez le catalogue et pré-inscrivez-vous
              </p>
              <Button asChild variant="secondary" className="mt-auto w-full">
                <Link to="/contact">
                  S'informer
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>;
};

export default Education;
