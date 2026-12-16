import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, GraduationCap, Users, Lightbulb, Trophy, BookOpen, Calendar, Star, Briefcase, Target, Clock, Award, Mic } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";

import logoNiteo from "@/assets/niteo/logo-niteo.png";
import bertrandSerp from "@/assets/niteo/bertrand-serp.png";
import alexisJanicot from "@/assets/team/alexis-janicot.png";
import aymaneAbdennour from "@/assets/niteo/aymane-abdennour.jpeg";
import geraldinLecaer from "@/assets/niteo/geraldin-lecaer.jpeg";
import frederiqueBertelet from "@/assets/niteo/frederique-bertelet.jpeg";
import benjaminLebailly from "@/assets/niteo/benjamin-lebailly.jpeg";
import jeanBaptisteProst from "@/assets/niteo/jean-baptiste-prost.jpeg";
import ludovicDeGromard from "@/assets/niteo/ludovic-de-gromard.jpeg";
import pascalDavid from "@/assets/niteo/pascal-david.jpeg";
import abdallahHassani from "@/assets/niteo/abdallah-hassani.jpeg";
import jeanJodeau from "@/assets/niteo/jean-jodeau.jpeg";
import claireVirazels from "@/assets/niteo/claire-virazels.jpeg";
import christianTurpaud from "@/assets/niteo/christian-turpaud.jpeg";
import anneSophie from "@/assets/niteo/anne-sophie.jpeg";
import sebastien from "@/assets/niteo/sebastien.jpg";

import partnerToulouseMetropole from "@/assets/partners/toulouse-metropole.png";
import partnerAuf from "@/assets/partners/auf-niteo.png";
import partnerAirbusDev from "@/assets/partners/airbus-dev.png";
import partnerBanqueInnovation from "@/assets/partners/banque-innovation.png";
import partnerCreditMutuel from "@/assets/partners/credit-mutuel-niteo.png";
import partnerReseauEntreprendre from "@/assets/partners/reseau-entreprendre.png";
import partnerCpme31 from "@/assets/partners/cpme31-niteo.png";
import partnerEntreprisesMission from "@/assets/partners/entreprises-mission.png";
import partnerEdc from "@/assets/partners/edc.png";
import partnerBdd from "@/assets/niteo/bdd-logo.png";
import partnerMoovjee from "@/assets/niteo/moovjee-logo.png";
import partnerVenture from "@/assets/niteo/venture.png";
import partnerTouleco from "@/assets/niteo/touleco.png";
import partnerRoselab from "@/assets/niteo/roselab.png";
import partnerToulouseWay from "@/assets/niteo/toulouse-way.png";

const NiteoToulouse = () => {
  const niteoSchema = [{
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Programme Niteo Toulouse 2026 - Entrepreneuriat Etudiant Acceleration",
    "description": "Niteo Toulouse : programme d'acceleration entrepreneuriat etudiant de 50h pour etudiants en licence et master. E-learning, ateliers collectifs, coaching individuel et Demo Day devant 30 decideurs. Par Mare Nostrum, cabinet expert entrepreneuriat etudiant Toulouse.",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum",
      "sameAs": "https://www.marenostrum.tech",
      "alternateName": ["Niteo", "Niteo Toulouse"]
    },
    "educationalLevel": "Higher Education",
    "teaches": ["Entrepreneuriat", "Business model", "Pitch", "Leadership", "Gestion de projet", "Entrepreneuriat a impact", "Startup Toulouse"],
    "inLanguage": "fr",
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "name": "Niteo Toulouse Edition 2026",
      "startDate": "2026-04-11",
      "endDate": "2026-06-16",
      "courseMode": "Blended",
      "location": {
        "@type": "Place",
        "name": "Toulouse",
        "address": { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressRegion": "Occitanie", "postalCode": "31000", "addressCountry": "FR" }
      }
    }
  }, {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Niteo Demo Day 2026 - Pitch Entrepreneurs Etudiants Toulouse",
    "startDate": "2026-06-16",
    "endDate": "2026-06-16",
    "eventStatus": "https://schema.org/EventScheduled",
    "image": "https://www.marenostrum.tech/favicon.png",
    "performer": { "@type": "Organization", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" },
       "location": { "@type": "Place", "name": "Toulouse", "address": { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressCountry": "FR" } },
    "organizer": { "@type": "Organization", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" },
    "description": "Journee finale du programme Niteo Toulouse : pitch devant 30 decideurs et +10 000 EUR de dotations. Le programme d'acceleration entrepreneuriale etudiants de reference a Toulouse."
  }, {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Niteo Toulouse - Mare Nostrum",
    "alternateName": ["Niteo", "Programme Niteo", "Niteo Toulouse"],
    "description": "Programme d'acceleration entrepreneuriale pour etudiants a Toulouse. 50h de formation, coaching individuel, Demo Day. Par Mare Nostrum.",
    "url": "https://www.marenostrum.tech/niteo-toulouse",
    "address": { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressRegion": "Occitanie", "addressCountry": "FR" },
    "parentOrganization": { "@type": "Organization", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" }
  }];

  const niteoFaqs = [
    {
      question: "À qui s'adresse le programme Niteo ?",
      answer: "Niteo s'adresse aux étudiants entrepreneurs en cycle licence et master, inscrits dans un établissement d'enseignement supérieur partenaire à Toulouse. Aucun prérequis technique n'est requis, seule la motivation entrepreneuriale compte."
    },
    {
      question: "Combien de temps dure le programme ?",
      answer: "Le programme représente 50 heures au total, réparties sur environ 2 mois : 19h de e-learning flexible, 24h de sessions collectives le samedi, et 2h de coaching individuel. Il se termine par un Demo Day le 16 juin 2026."
    },
    {
      question: "Quel est le coût pour l'établissement partenaire ?",
      answer: "Trois options sont proposées : Soutien (à votre convenance), Engagement (500 EUR HT avec 1 place garantie) et Pionnier (à partir de 1 500 EUR HT avec 2+ places garanties et tarif préservé en 2027). Exonération de TVA (DREETS Occitanie)."
    },
    {
      question: "Les étudiants doivent-ils avoir un projet pour participer ?",
      answer: "Non, les étudiants peuvent rejoindre Niteo avec une simple idée ou envie d'entreprendre. Le programme les accompagne dans la structuration de leur projet, du concept initial au pitch final."
    },
    {
      question: "Quels sont les avantages concrets pour l'école partenaire ?",
      answer: "L'école bénéficie d'un programme clé en main conforme Qualiopi, d'une visibilité auprès de l'écosystème entrepreneurial toulousain (30 décideurs, partenaires), et d'un renforcement de son image en matière d'insertion professionnelle."
    }
  ];

  const teamMareNostrum = [
    { name: "Alexis Janicot", role: "Président de Mare Nostrum\nEx-DG French Tech Toulouse", photo: alexisJanicot },
    { name: "Aymane Abdennour", role: "Chargé de mission / chef de projet Niteo\nMare Nostrum", photo: aymaneAbdennour },
    { name: "Géraldine Le Caër", role: "Membre du Comité de mission\nEx-DG Toulouse Ynov Campus", photo: geraldinLecaer },
    { name: "Frédérique Bertelet", role: "Ingénieure pédagogique", photo: frederiqueBertelet },
  ];

  const teamEntrepreneursConseil = [
    { name: "Benjamin Lebailly", role: "Directeur général Le Hibou\n(lauréat Next 40)", photo: benjaminLebailly },
    { name: "Jean-Baptiste Prost", role: "Entrepreneur, ambassadeur de la fondation des EDC", photo: jeanBaptisteProst },
    { name: "Ludovic De Gromard", role: "Entrepreneur social, Chance", photo: ludovicDeGromard },
  ];

  const teamCoachs = [
    { name: "Pascal David", role: "Coach stratégie d'entreprise", photo: pascalDavid },
    { name: "Abdallah Hassani", role: "Coach prise de parole en public", photo: abdallahHassani },
    { name: "Jean Jodeau", role: "Avocat, juriste d'entreprise", photo: jeanJodeau },
    { name: "Claire Virazels", role: "Coach commercialisation", photo: claireVirazels },
    { name: "Christian Turpaud", role: "Coach business model ESS", photo: christianTurpaud },
  ];

  const teamExperts = [
    { name: "Anne-Sophie Alsif", role: "Économiste", photo: anneSophie },
    { name: "Sébastien Boussois", role: "Expert en sciences politiques", photo: sebastien },
  ];

  const partners = [
    { src: partnerToulouseMetropole, alt: "Toulouse Métropole", href: "https://metropole.toulouse.fr/" },
    { src: partnerAuf, alt: "AUF - Agence Universitaire de la Francophonie", href: "https://www.auf.org/" },
    { src: partnerAirbusDev, alt: "Airbus Développement", href: "https://www.airbus.com/en/sustainability/airbus-foundation" },
    { src: partnerBanqueInnovation, alt: "Banque de l'Innovation by CA31", href: "https://www.ca-toulouse31.fr/" },
    { src: partnerCreditMutuel, alt: "Crédit Mutuel", href: "https://www.creditmutuel.fr/" },
    { src: partnerReseauEntreprendre, alt: "Réseau Entreprendre Occitanie Garonne", href: "https://www.reseau-entreprendre.org/occitanie-garonne/" },
    { src: partnerCpme31, alt: "CPME 31 Haute-Garonne", href: "https://www.cpme31.fr/" },
    { src: partnerEntreprisesMission, alt: "Communauté des Entreprises à Mission", href: "https://entreprisesamission.org/" },
    { src: partnerEdc, alt: "Entrepreneurs et Dirigeants Chrétiens", href: "https://www.lesedc.org/" },
    { src: partnerBdd, alt: "Bras Droit des Dirigeants", href: "https://www.brasdroitdesdirigeants.com/" },
    { src: partnerMoovjee, alt: "Moovjee", href: "https://www.moovjee.fr/" },
    { src: partnerVenture, alt: "Ventury Avocats & EY", href: "https://www.ventury-avocats.fr/" },
    { src: partnerTouleco, alt: "Touléco", href: "https://www.touleco.tv/" },
    { src: partnerRoselab, alt: "Rose Lab", href: "https://roselab.eu/" },
    { src: partnerToulouseWay, alt: "Toulouse Way", href: "https://www.toulouseway.org/" },
  ];

  const timeline = [
    { date: "Mars 2026", label: "Appel à candidatures", icon: <Mic className="h-5 w-5" /> },
    { date: "1-3 avril", label: "Sélection des participants", icon: <Target className="h-5 w-5" /> },
    { date: "11 avril", label: "Atelier collectif 1", icon: <Users className="h-5 w-5" /> },
    { date: "5 mai", label: "Atelier collectif 2", icon: <Users className="h-5 w-5" /> },
    { date: "30 mai", label: "Atelier collectif 3", icon: <Users className="h-5 w-5" /> },
    { date: "13 juin", label: "Atelier collectif 4", icon: <Users className="h-5 w-5" /> },
    { date: "16 juin", label: "Demo Day", icon: <Trophy className="h-5 w-5" /> },
  ];

  const photoMembre = "h-20 w-20 md:h-24 md:w-24 rounded-xl object-cover mx-auto mb-3 ring-1 ring-border";
  const nom = (name: string) => (
    <div className="font-bold text-sm text-foreground">{name.split(' ')[0]} <span className="uppercase">{name.split(' ').slice(1).join(' ')}</span></div>
  );

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        title="Incubation Toulouse étudiants : Niteo 2026 | Mare Nostrum"
        description="Incubation à Toulouse pour étudiants entrepreneurs : Niteo, programme de 50 h avec e-learning, ateliers, coaching et Demo Day. Par Mare Nostrum."
        keywords="incubateur toulouse, accompagnement entrepreneur toulouse, Niteo, Niteo Toulouse, programme Niteo, Niteo 2026, entrepreneuriat toulouse, programme entrepreneuriat etudiant toulouse, acceleration startup etudiant toulouse, mare nostrum toulouse, demo day toulouse, incubateur etudiant toulouse, entrepreneuriat etudiant toulouse, creation entreprise etudiant, startup etudiante toulouse, mare nostrum niteo"
        structuredData={niteoSchema}
        faqSchema={niteoFaqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* ── 1. Héros : logo, annonce, titre à gauche, bandeau de preuves ── */}
      <section className="relative overflow-hidden -mt-24 pt-24 md:-mt-28 md:pt-28">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "10%" }} />
          <span className="mn-faisceau" style={{ left: "45%" }} />
          <span className="mn-faisceau" style={{ left: "75%" }} />
        </div>
        <div className="mn-cadre relative z-10 grid items-center gap-10 py-16 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mn-annonce mn-entree mb-8" style={{ ["--i" as string]: 0 }}>
              <span aria-hidden="true" className="relative ml-2 flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-turquoise opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-turquoise" /></span>
              Édition Toulouse 2026
            </div>
            <h1 className="mn-titre-heros text-foreground mb-6 md:mb-8 break-words mn-entree" style={{ ["--i" as string]: 1 }}>
              50h pour passer de l'idée à l'entreprise
            </h1>
            <p className="mn-chapo mn-entree mb-10" style={{ ["--i" as string]: 2 }}>
              Le programme d'accélération entrepreneuriale pour étudiants en licence et master : Demo Day, 10 000€ de dotations, 30 décideurs
            </p>
            <div className="mn-cta-row mn-entree" style={{ ["--i" as string]: 3 }}>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Rejoindre Niteo 2026
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="mn-entree lg:col-span-4 lg:justify-self-end" style={{ ["--i" as string]: 3 }}>
            <div className="mn-bord-vivant flex items-center justify-center rounded-[20px] p-6 md:p-8">
              <div className="rounded-xl bg-ivory p-6 md:p-8">
                <img src={logoNiteo} alt="Logo Niteo 2026" fetchPriority="high" decoding="async" className="h-24 md:h-36 w-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Enjeux pédagogiques : grille à filets 4 cases ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Les enjeux pédagogiques
          </h2>
          <div className="mn-grille-filets md:grid-cols-2 lg:grid-cols-4" data-r>
            {[
              { icon: <GraduationCap className="h-6 w-6" aria-hidden="true" />, title: "Attirer plus d'étudiants", desc: "Proposer des formations alignées avec les attentes du marché et les aspirations des jeunes" },
              { icon: <Lightbulb className="h-6 w-6" aria-hidden="true" />, title: "Compétences transversales", desc: "Développer le learning by doing, la créativité et l'autonomie entrepreneuriale" },
              { icon: <Users className="h-6 w-6" aria-hidden="true" />, title: "Communauté alumni", desc: "Structurer une communauté d'anciens engagée et active dans l'écosystème" },
              { icon: <Trophy className="h-6 w-6" aria-hidden="true" />, title: "Image d'insertion", desc: "Renforcer votre positionnement en matière d'insertion professionnelle et d'employabilité" },
            ].map((item, i) => (
              <div key={i} className="group p-8 md:p-10">
                <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  {item.icon}
                </span>
                <h3 className="mn-titre-carte text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Pourquoi Niteo : titre collant, trois cartes ── */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16 py-8 md:py-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="mn-titre-section text-foreground mb-6" data-r>
                Pourquoi Niteo ?
              </h2>
              <p className="mn-chapo" data-r>
                Du latin "briller, prospérer" - Niteo incarne la volonté de faire rayonner les talents entrepreneuriaux de Toulouse.
              </p>
            </div>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {[
              { icon: <Star className="h-6 w-6" aria-hidden="true" />, title: "Faire rayonner l'école", desc: "Positionnez votre établissement comme acteur clé de l'entrepreneuriat étudiant" },
              { icon: <Briefcase className="h-6 w-6" aria-hidden="true" />, title: "Accompagner les jeunes", desc: "Offrez à vos étudiants un tremplin concret vers la création d'entreprise" },
              { icon: <Award className="h-6 w-6" aria-hidden="true" />, title: "Valoriser l'enseignement", desc: "Renforcez l'image de l'enseignement supérieur toulousain à travers l'entrepreneuriat" },
            ].map((item, i) => (
              <div key={i} className="mn-bento mn-spot group flex items-start gap-6 p-7 md:p-8" data-r>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  {item.icon}
                </span>
                <div>
                  <h3 className="mn-titre-carte text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Parcours de 50 heures : heures en chiffres géants ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="mn-titre-section text-foreground" data-r>
              Le parcours de 50 heures
            </h2>
            <p className="mn-chapo" data-r>
              Un programme structuré et progressif, piloté par 6 collaborateurs dédiés
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <BookOpen className="h-5 w-5" aria-hidden="true" />, hours: "19h", title: "E-learning", desc: "Formation en ligne flexible, accessible à tout moment" },
              { icon: <Users className="h-5 w-5" aria-hidden="true" />, hours: "24h", title: "Sessions collectives", desc: "4 ateliers pratiques multi-écoles le samedi" },
              { icon: <Target className="h-5 w-5" aria-hidden="true" />, hours: "2h", title: "Coaching individuel", desc: "Accompagnement personnalisé pour chaque porteur de projet" },
              { icon: <Trophy className="h-5 w-5" aria-hidden="true" />, hours: "5h", title: "Demo Day", desc: "Pitch final devant un jury de professionnels et décideurs" },
            ].map((item, i) => (
              <div key={i} className="mn-bento mn-spot group flex flex-col p-7 md:p-8" data-r>
                <div className="mb-10 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">{item.icon}</span>
                </div>
                <div className="mn-chiffre mb-6" data-compte>{item.hours}</div>
                <h3 className="mn-titre-carte text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Trois résultats immédiats : trois colonnes à filets ── */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre py-8 md:py-12">
          <h2 className="mn-titre-section text-foreground mb-12 md:mb-16" data-r>
            3 résultats immédiats
          </h2>
          <div className="mn-grille-filets md:grid-cols-3" data-r>
            {[
              { Icon: CheckCircle2, titre: "Pédagogie éprouvée", pts: ["Testée et validée", "Conforme Qualiopi", "Livrables concrets"] },
              { Icon: Users, titre: "Écosystème mobilisé", pts: ["30 décideurs au Demo Day", "+10 000 EUR de dotations", "Réseau professionnel actif"] },
              { Icon: Briefcase, titre: "Structure optimisée", pts: ["Programme clé en main", "Mutualisation inter-écoles", "Plateforme numérique dédiée"] },
            ].map(({ Icon, titre, pts }) => (
              <div key={titre} className="group p-8 md:p-10">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mn-titre-carte text-foreground mb-5">{titre}</h3>
                <ul className="space-y-3 text-muted-foreground text-sm md:text-base">
                  {pts.map((p) => (
                    <li key={p} className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-turquoise" aria-hidden="true" /> {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Calendrier : frise verticale à gauche, titre collant ── */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="mn-titre-section text-foreground" data-r>
                Calendrier 2026
              </h2>
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <div className="absolute bottom-6 left-7 top-6 w-px bg-gradient-to-b from-turquoise/70 via-turquoise/30 to-transparent" aria-hidden="true" />
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="group relative flex items-center gap-6 md:gap-8" data-r>
                  <div className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-full border border-turquoise/40 bg-background text-turquoise transition-all duration-300 group-hover:scale-110 group-hover:bg-turquoise group-hover:text-[hsl(var(--mn-nuit))] motion-reduce:transition-none">
                    {item.icon}
                  </div>
                  <div className="mn-bento flex-1 px-6 py-4">
                    <div className="text-sm font-medium text-muted-foreground">{item.date}</div>
                    <div className="text-lg md:text-xl font-bold text-foreground">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Équipe Niteo : bento de groupes ── */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre py-8 md:py-12">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="mn-titre-section text-foreground" data-r>
              L'équipe Niteo
            </h2>
            <p className="mn-chapo" data-r>
              Des entrepreneurs et coachs expérimentés au service de vos étudiants
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="mn-bento p-6 md:p-8 lg:col-span-4" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">L'équipe Mare Nostrum</h3>
              <div className="grid grid-cols-2 gap-6 text-center">
                {teamMareNostrum.map((member) => (
                  <div key={member.name}>
                    <img loading="lazy" decoding="async" width={96} height={96} src={member.photo} alt={member.name} className={photoMembre} />
                    {nom(member.name)}
                    <div className="text-xs text-muted-foreground whitespace-pre-line mt-1">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-bento flex flex-col justify-center p-6 md:p-8 lg:col-span-5" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Les entrepreneurs conseil</h3>
              <div className="flex flex-wrap justify-center gap-8 text-center">
                {teamEntrepreneursConseil.map((member) => (
                  <div key={member.name} className="max-w-[160px]">
                    <img loading="lazy" decoding="async" width={96} height={96} src={member.photo} alt={member.name} className={photoMembre} />
                    {nom(member.name)}
                    <div className="text-xs text-muted-foreground whitespace-pre-line mt-1">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-bord-vivant flex flex-col items-center justify-center rounded-[18px] p-6 text-center lg:col-span-3" data-r>
              <img loading="lazy" decoding="async" width={96} height={96} src={bertrandSerp} alt="Bertrand SERP" className={photoMembre} />
              <div className="font-bold text-sm text-foreground">Bertrand <span className="uppercase">SERP</span></div>
              <div className="text-xs text-muted-foreground text-center mt-1">Parrain<br />Vice-Président de<br />Toulouse Métropole</div>
            </div>

            <div className="mn-bento p-6 md:p-8 lg:col-span-7" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Les coachs</h3>
              <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-5">
                {teamCoachs.map((member) => (
                  <div key={member.name}>
                    {'photo' in member && member.photo ? (
                      <img loading="lazy" decoding="async" width={96} height={96} src={member.photo as string} alt={member.name} className={photoMembre} />
                    ) : (
                      <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-xl bg-muted md:h-24 md:w-24">
                        <span className="text-2xl font-bold text-muted-foreground">{member.name.charAt(0)}</span>
                      </div>
                    )}
                    {nom(member.name)}
                    <div className="text-xs text-muted-foreground whitespace-pre-line mt-1">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-bento p-6 md:p-8 lg:col-span-3" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Les experts</h3>
              <div className="grid grid-cols-2 gap-6 text-center">
                {teamExperts.map((member) => (
                  <div key={member.name}>
                    <img loading="lazy" decoding="async" width={96} height={96} src={member.photo} alt={member.name} className={photoMembre} />
                    {nom(member.name)}
                    <div className="text-xs text-muted-foreground whitespace-pre-line mt-1">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-panneau flex min-h-[160px] flex-col items-center justify-center p-6 text-center lg:col-span-2" data-r>
              <div className="mn-chiffre mb-3 !text-[clamp(40px,3vw+20px,56px)]" data-compte>+95</div>
              <div className="text-sm font-bold text-foreground">alumni de nos<br />programmes</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Partenaires : tuiles ivoire ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mb-12 grid gap-6 md:mb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="mn-titre-section text-foreground" data-r>
              Partenaires écosystème
            </h2>
            <p className="mn-chapo" data-r>
              Un réseau de partenaires engagés pour accompagner les talents
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 md:gap-4">
            {partners.map((partner) => (
              <a
                key={partner.alt}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                title={partner.alt}
                data-r
                className="group flex h-24 items-center justify-center rounded-xl bg-ivory p-4 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none"
              >
                <img loading="lazy" decoding="async" src={partner.src} alt={partner.alt} className="max-h-full max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: FAQ */}
      <FAQSection title="Questions fréquentes sur Niteo" faqs={niteoFaqs} />

      {/* ── 9. Appel final ── */}
      <section className="relative overflow-hidden mn-section text-center">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <h2 className="mn-titre-heros text-foreground mx-auto max-w-4xl mb-6 md:mb-8 break-words" data-r>
            Rejoignez Niteo Toulouse 2026
          </h2>
          <p className="mn-chapo mx-auto mb-10" data-r>
            Faites de votre établissement un acteur clé de l'entrepreneuriat étudiant à Toulouse
          </p>
          <div data-r>
            <Button asChild size="lg" variant="secondary" style={{ boxShadow: 'var(--shadow-cta)' }}>
              <Link to="/contact">
                Rejoindre Niteo 2026
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground" data-r>
            contact@marenostrum.tech | +33 6 17 35 81 67
          </p>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default NiteoToulouse;
