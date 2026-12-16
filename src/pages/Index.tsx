import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, TrendingUp, Users, Target, Lightbulb, Globe, ShieldCheck, Star, Award, MapPin, Rocket, Compass, Bot } from "lucide-react";
import photoFresque from "@/assets/fresque-1.jpg";
import photoAtelier from "@/assets/formation-workshop.jpg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TestimonialCard from "@/components/TestimonialCard";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FAQSection from "@/components/FAQSection";

import hufLogo from "@/assets/partners/huf.png";
import bidayaLogo from "@/assets/partners/bidaya.png";
import toulouseWayLogo from "@/assets/partners/toulouse-way.png";
import airbusLogo from "@/assets/partners/airbus.png";
import roseLabLogo from "@/assets/partners/rose-lab.png";
import cpme31Logo from "@/assets/partners/cpme31.png";
import creditMutuelLogo from "@/assets/partners/credit-mutuel.png";
import toulecoLogo from "@/assets/partners/touleco.png";
import imaginationsFertilesLogo from "@/assets/partners/imaginations-fertiles.png";
import emergingBusinessLogo from "@/assets/partners/emerging-business.png";
import moovjeeLogo from "@/assets/partners/moovjee.png";
// Carte du héros : 119 Ko de données, chargée après le premier affichage.
const HeroMap = lazy(() => import("@/components/HeroMap"));
import PainPoints from "@/components/PainPoints";
import ImpactStats from "@/components/ImpactStats";
const Index = () => {

  const homePageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Conseil en Entrepreneuriat",
      "provider": { "@id": "https://www.marenostrum.tech/#organization" },
      "areaServed": [
        {
          "@type": "City",
          "name": "Toulouse"
        },
        {
          "@type": "City",
          "name": "Paris"
        },
        {
          "@type": "City",
          "name": "Casablanca"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Services Mare Nostrum",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mare Nostrum Éducation",
              "description": "Programmes d'éducation entrepreneuriale pour établissements"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mare Nostrum Croissance",
              "description": "Accompagnement des entrepreneurs à impact"
            }
          }
        ]
      }
    }
  ];

  const faqs = [
    {
      question: "Qu'est-ce que Mare Nostrum ?",
      answer: "Mare Nostrum est un cabinet de conseil en entrepreneuriat à impact, fondé en 2023 à Toulouse. Nous accompagnons les écoles et les entrepreneurs à travers deux pôles : Mare Nostrum Éducation pour les programmes d'entrepreneuriat étudiant dans les écoles et universités, et Mare Nostrum Croissance pour les entrepreneurs à impact."
    },
    {
      question: "Quels programmes proposez-vous pour les étudiants entrepreneurs ?",
      answer: "Nous proposons le programme Niteo Toulouse, un parcours d'accélération entrepreneuriale de 50h pour étudiants en licence et master. Il comprend du e-learning, des ateliers collectifs, du coaching individuel et un Demo Day devant 30 décideurs. Nous proposons aussi des fresques de l'esprit d'entreprendre, des hackathons et des programmes premium pour les écoles."
    },
    {
      question: "Dans quelles villes êtes-vous présents ?",
      answer: "Mare Nostrum est implanté à Toulouse, Paris et Casablanca, avec un réseau de 135+ experts dans 11 pays : Tunisie, Sénégal, Maroc, Grèce, France, Égypte, Côte d'Ivoire, Congo, Burkina Faso, Belgique et Andorre. Nous intervenons dans toute la francophonie."
    },
    {
      question: "Comment puis-je travailler avec Mare Nostrum ?",
      answer: "Commencez par planifier un rendez-vous de découverte gratuit. Nous analyserons vos besoins (école ou entreprise), vous proposerons une solution sur mesure, puis lancerons l'accompagnement avec notre équipe d'experts."
    },
    {
      question: "Quels résultats obtenez-vous avec vos clients ?",
      answer: "Nous avons accompagné 80+ entrepreneurs et 30+ écoles partenaires (70% de projets à impact). Plus de 95% de satisfaction clients, 210+ mises en relation professionnelles, 32 projets collaboratifs initiés. Notre réseau mobilise 135+ experts avec 2000 années d'expérience cumulées dans 11 pays."
    }
  ];

  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead 
        title="Incubation et création d'entreprise Toulouse | Mare Nostrum" 
        description="Mare Nostrum accompagne entrepreneurs et étudiants à Toulouse : incubation, programme Niteo, club, mentorat. Création d'entreprise, Afrique francophone." 
        keywords="entrepreneuriat toulouse, entrepreneuriat etudiant, entrepreneuriat afrique, entrepreneuriat etudiant toulouse, Niteo, Niteo Toulouse, programme Niteo, mare nostrum, conseil entrepreneuriat toulouse, accompagnement entrepreneur toulouse, incubateur toulouse, startup toulouse, creation entreprise toulouse, entrepreneuriat afrique francophone, entrepreneuriat francophonie, startup afrique, club entrepreneur, education entrepreneuriale, entrepreneuriat jeune, entrepreneuriat universite, entrepreneuriat ecole, Casablanca, Senegal, Cote d'Ivoire, entreprise a mission"
        structuredData={homePageSchema}
        faqSchema={faqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* ── 1. Héros : titre à gauche en deux tons, carte des traversées à droite, faisceaux turquoise ── */}
      <section className="relative overflow-hidden -mt-24 pt-24 md:-mt-28 md:pt-28">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "10%" }} />
          <span className="mn-faisceau" style={{ left: "40%" }} />
          <span className="mn-faisceau" style={{ left: "70%" }} />
        </div>
        <div className="mn-grain absolute inset-0 pointer-events-none" aria-hidden="true"></div>
        <div className="hidden lg:block"><Suspense fallback={null}><HeroMap /></Suspense></div>
        <div className="mn-cadre relative z-10 grid min-h-[86svh] items-center py-16 md:py-24">
          <div className="max-w-4xl">
            <div className="mn-annonce mn-entree mb-8" style={{ ["--i" as string]: 0 }}>
              <span aria-hidden="true" className="relative ml-2 flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-turquoise opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-turquoise" /></span>
              Structure d'accompagnement à l'entrepreneuriat
            </div>
            <h1 className="mn-titre-heros text-foreground mb-6 md:mb-8 break-words">
              <span className="mn-entree block" style={{ ["--i" as string]: 1 }}>Entre l’idée et les premiers clients, il y a une traversée.</span>
              <span className="mn-entree block text-turquoise" style={{ ["--i" as string]: 2 }}>Nous la menons avec vous.</span>
            </h1>
            <p className="mn-chapo mn-entree mb-3" style={{ ["--i" as string]: 3 }}>
              Mare Nostrum se construit pour celles et ceux qui agissent pour un monde meilleur
            </p>
            <p className="mn-entree text-[15px] font-medium text-turquoise/90 mb-10" style={{ ["--i" as string]: 3 }}>
              L'alliance des traversées entrepreneuriales francophones
            </p>
            <div className="mn-cta-row mn-entree" style={{ ["--i" as string]: 4 }}>
              <Button asChild size="lg">
                <Link to="/expertise">
                  <GraduationCap aria-hidden="true" />
                  Je suis une institution
                </Link>
              </Button>
              <Button asChild size="lg" variant="verre">
                <Link to="/education">
                  <TrendingUp aria-hidden="true" />
                  Je suis un entrepreneur
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Preuves : bandeau à filets (Linear), chiffres qui défilent ── */}
      <section className="relative z-10 border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {[
              { icon: ShieldCheck, label: "Société à Mission" },
              { icon: Users, label: "100+ entrepreneurs accompagnés" },
              { icon: Star, label: "30+ écoles partenaires" },
              { icon: Users, label: "135+ experts actifs" },
              { icon: MapPin, label: "11 pays d'intervention" },
              { icon: Award, label: "Depuis 2023" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 py-5 pr-4 text-sm font-medium text-foreground/80 lg:border-l lg:border-border lg:pl-5 lg:first:border-l-0 lg:first:pl-0" data-r>
                <Icon className="h-4 w-4 flex-none text-turquoise" aria-hidden="true" />
                <span data-compte>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 3. Services : grille bento, légende « Titre. description » + flèche ronde (Linear) ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mn-eyebrow-turquoise mb-4" data-r>Nos services</div>
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Nous vous accompagnons à passer de l'idée à l'action.
          </h2>

          <div className="grid gap-4 md:grid-cols-6 md:auto-rows-[minmax(240px,auto)]">
            {[
              { title: "Incubation", description: "Niteo : programme d’accompagnement", Icon: Rocket, href: "https://niteo.marenostrum.tech/", place: "md:col-span-4 md:row-span-2", photo: photoAtelier },
              { title: "Formation professionnelle", description: "Certifié Qualiopi", Icon: GraduationCap, href: "/education", place: "md:col-span-2" },
              { title: "Expertise", description: "Pôle d’expertise et d’ingénierie pour l’enseignement supérieur", Icon: Compass, href: "/expertise", place: "md:col-span-2" },
              { title: "Logiciel IA", description: "Veluo : agent IA des chefs de projet et des entrepreneurs", Icon: Bot, href: "https://veluo.marenostrum.tech/", place: "md:col-span-3" },
              { title: "Réseau", description: "Club Mare Nostrum : communauté d’entrepreneurs dans la francophonie", Icon: Users, href: "/club", place: "md:col-span-3" },
            ].map(({ title, description, Icon, href, place, photo }) => {
              const contenu = (
                <>
                  {photo && (
                    <>
                      <img src={photo} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none" />
                      <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(var(--mn-ink) / 0.05) 0%, hsl(var(--mn-ink) / 0.95) 100%)" }} />
                    </>
                  )}
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="relative mt-auto flex items-end justify-between gap-6 pt-12">
                    <span>
                      <span className={`block font-bold text-foreground ${photo ? "text-2xl md:text-4xl tracking-tight mb-2" : "text-lg md:text-xl mb-1"}`}>{title}</span>
                      <span className="block text-muted-foreground">{description}</span>
                    </span>
                    <span className="mn-fleche-ronde" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                  </span>
                </>
              );
              const cls = `mn-bento mn-spot group relative flex flex-col overflow-hidden p-6 md:p-8 text-left ${place} ${photo ? "min-h-[360px]" : ""}`;
              const label = `Découvrir ${title}`;
              return href.startsWith("/")
                ? <Link key={title} to={href} className={cls} aria-label={label} data-r>{contenu}</Link>
                : <a key={title} href={href} className={cls} aria-label={label} data-r>{contenu}</a>;
            })}
          </div>
        </div>
      </section>

      {/* ── 4. Le diagnostic ── */}
      <PainPoints />

      {/* ── 5. Chiffres ── */}
      <ImpactStats />

      {/* ── 6. Qui sommes-nous : photo qui s'ouvre à gauche, texte à droite, valeurs en liste ── */}
      <section className="mn-section">
        <div className="mn-cadre grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[18px]" data-r="masque">
            <img src={photoFresque} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </figure>
          <div>
            <div className="mn-eyebrow-turquoise mb-4" data-r>À propos</div>
            <h2 className="mn-titre-section text-foreground mb-8" data-r>
              Qui sommes-nous ?
            </h2>
            <p className="mn-chapo text-foreground/85 mb-5" data-r>
              Mare Nostrum est une structure d'accompagnement à l'entrepreneuriat, fondée en 2023. Plusieurs services sont proposés pour accompagner celles et ceux qui veulent lancer une nouvelle activité, dans la francophonie.
            </p>
            <p className="mn-chapo mb-10" data-r>
              Notre raison d'être est de renforcer les capacités des entreprises à devenir des acteurs plus efficaces de la coopération territoriale, de la protection du vivant et de l’inclusion de publics vulnérables.
            </p>
            <ul className="flex flex-wrap gap-2.5" data-r>
              {[
                { Icon: Target, label: "Respect" },
                { Icon: Lightbulb, label: "Enthousiasme" },
                { Icon: Users, label: "Fiabilité" },
                { Icon: TrendingUp, label: "Impact" },
                { Icon: Globe, label: "Co-apprentissage" },
              ].map(({ Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-lg border border-border bg-[hsl(var(--mn-ivory)/0.04)] px-4 py-2.5 font-medium text-foreground transition-colors hover:border-turquoise/50 hover:text-turquoise">
                  <Icon className="h-4 w-4 text-turquoise" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 7. Témoignages : mur en colonnes décalées (Supabase) ── */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mn-eyebrow-turquoise mb-4" data-r>Témoignages</div>
          <h2 className="mn-titre-section text-foreground mb-12 md:mb-16" data-r>
            Ils nous font confiance
          </h2>
          <div className="grid gap-4 lg:grid-cols-3 lg:items-start">
            <TestimonialCard text="Quelque chose qui était présent à chaque instant (du Programme) c'est l'échange d'expérience et d'opinion. Ce qui permettait un retour permanent, constructif et pointilleux tout ça dans la bienveillance et la bonne humeur" author="Annabel" role="Etudiante et néo-entrepreneure accompagnée par Mare Nostrum" />
            <div className="lg:mt-16"><TestimonialCard text="Un acteur efficace, engagé et authentique, qui accompagne réellement les établissements dans leur transformation." author="Géraldine" role="Directrice d'établissement d'enseignement partenaire" /></div>
            <div className="lg:-mt-0"><TestimonialCard text="Être ici aux côtés de l'ensemble des porteurs de projet, pour moi, c'était important. Parce que ce sont des jeunes audacieux, persévérants, et parce qu'on a besoin d'un entrepreneuriat qui est en capacité de pouvoir changer le monde. Ils mettent leurs convictions au service de solutions. Ce sont des solutions concrètes et performantes. Faites leur confiance, aidez-les, accompagnez-les !" author="Nadia Pellefigue" role="Vice-présidente de la région Occitanie (France)" /></div>
          </div>
        </div>
      </section>

      {/* ── 8. Partenaires : titre à gauche, bandeau continu de tuiles ivoire ── */}
      <section className="mn-section-serree overflow-hidden border-y border-border">
        <div className="mn-cadre mb-10 md:mb-14 grid gap-4 md:grid-cols-2 md:items-end">
          <h2 className="mn-titre-section text-foreground" data-r>
            Nos Partenaires et Référents
          </h2>
          <p className="mn-chapo md:justify-self-end md:text-right" data-r>
            Ils nous font confiance et contribuent à notre mission
          </p>
        </div>
          <div className="mn-marquee mn-marquee-mask overflow-hidden motion-reduce:overflow-x-auto">
            <div className="mn-marquee-track flex w-max animate-scroll motion-reduce:animate-none">
                <div className="flex shrink-0 gap-4 md:gap-6 pr-4 md:pr-6">
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={hufLogo} alt="HUF - Partenaire Mare Nostrum accompagnement entrepreneuriat Toulouse" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={bidayaLogo} alt="Bidaya - Partenaire Mare Nostrum entrepreneuriat Maroc Casablanca" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={toulouseWayLogo} alt="Toulouse Way - Partenaire écosystème entrepreneurial Toulouse Occitanie" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={airbusLogo} alt="Airbus Développement - Partenaire innovation entreprises Toulouse Aerospace" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={roseLabLogo} alt="Rose Lab - Partenaire incubateur startups entreprises à impact" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={cpme31Logo} alt="CPME 31 Haute-Garonne - Confédération PME entrepreneurs Toulouse" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={creditMutuelLogo} alt="Crédit Mutuel - Partenaire financement entrepreneurs PME" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <a href="https://www.touleco.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg"><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={toulecoLogo} alt="Touleco - Média économique Toulouse Occitanie partenaire Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://www.imaginationsfertiles.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg"><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={imaginationsFertilesLogo} alt="Imaginations Fertiles - Partenaire créativité innovation entrepreneuriale" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://emergingbusinessfactory.com/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg"><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={emergingBusinessLogo} alt="Emerging Business Factory - Accélérateur startups scale-ups Toulouse" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://www.moovjee.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg"><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={moovjeeLogo} alt="Moovjee - Mouvement jeunes entrepreneurs France accompagnement création" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                </div>
                <div className="flex shrink-0 gap-4 md:gap-6 pr-4 md:pr-6" aria-hidden="true">
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={hufLogo} alt="Hub France IA, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={bidayaLogo} alt="Bidaya, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={toulouseWayLogo} alt="Toulouse Way, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={airbusLogo} alt="Airbus Developpement, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={roseLabLogo} alt="Rose Lab, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={cpme31Logo} alt="CPME 31, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <div className="group flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={creditMutuelLogo} alt="Crédit Mutuel, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div>
                  <a href="https://www.touleco.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg" tabIndex={-1}><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={toulecoLogo} alt="ToulÉco, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://www.imaginationsfertiles.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg" tabIndex={-1}><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={imaginationsFertilesLogo} alt="Les Imaginations Fertiles, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://emergingbusinessfactory.com/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg" tabIndex={-1}><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={emergingBusinessLogo} alt="Emerging Business Factory, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                  <a href="https://www.moovjee.fr/" target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-lg" tabIndex={-1}><div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5"><img src={moovjeeLogo} alt="Moovjee, partenaire de Mare Nostrum" loading="lazy" decoding="async" className="max-h-14 max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" /></div></a>
                </div>
            </div>
          </div>
      </section>

      <FAQSection faqs={faqs} />

      {/* ── 9. Appel final : faisceaux et halo, grand titre centré (seul moment centré de la page) ── */}
      <section className="relative overflow-hidden mn-section text-center">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <div className="mn-eyebrow-light mb-6" data-r>Travaillons ensemble</div>
          <h2 className="mn-titre-heros text-foreground mx-auto max-w-4xl mb-6 md:mb-8 break-words" data-r>
            Prêt à construire l'avenir ensemble ?
          </h2>
          <p className="mn-chapo mx-auto mb-10" data-r>
            Rejoignez les écoles et entrepreneurs qui transforment leurs ambitions en réalité
          </p>
          <div data-r>
            <Button asChild size="lg" variant="secondary" style={{ boxShadow: 'var(--shadow-cta)' }}>
              <Link to="/contact">
                Contactez-nous maintenant
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>;
};

export default Index;