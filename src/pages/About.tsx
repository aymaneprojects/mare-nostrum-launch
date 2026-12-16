import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Globe, Heart, Users, Target, Lightbulb, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import alexisJanicotImg from "@/assets/team/alexis-janicot.png";
import aymaneAbdennourImg from "@/assets/team/aymane-abdennour.png";
import julienneMukabucyanaImg from "@/assets/team/julienne-mukabucyana.jpg";
import yasmineArezkiImg from "@/assets/team/yasmine-arezki.jpg";
import muhannadAlfgiImg from "@/assets/team/muhannad-alfgi.jpg";
import marieCarolleMarcelinImg from "@/assets/team/marie-carolle-marcelin.jpg";
import lamineNdiayeImg from "@/assets/team/lamine-ndiaye.jpg";
import aristideEliezerGnangueBongomaImg from "@/assets/team/aristide-eliezer-gnangue-bongoma.jpg";
import claireGoursauImg from "@/assets/team/claire-goursau.jpg";
import bouchaibMernariImg from "@/assets/team/bouchaib-mernari.jpeg";
import geraldineLeCaerImg from "@/assets/team/geraldine-le-caer.jpg";
import khalidEzzemaniImg from "@/assets/team/khalid-ezzemani.png";

import alainJanicotImg from "@/assets/team/alain-janicot.png";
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
import francophonieScientiqueImg from "@/assets/francophonie-scientifique.jpg";

const VALEURS = [
  { title: "Respect",          text: "Nous plaçons l'humain au centre de nos actions et respectons la diversité des parcours et des cultures." },
  { title: "Enthousiasme",     text: "Nous croyons en la force de l'énergie positive et de la passion pour transformer les projets en réalités." },
  { title: "Fiabilité",        text: "Nos clients peuvent compter sur nous. Nous tenons nos engagements avec rigueur et professionnalisme." },
  { title: "Impact",           text: "Chacune de nos actions vise un impact concret et mesurable sur les entrepreneurs et les écoles que nous accompagnons." },
  { title: "Co-apprentissage", text: "Nous grandissons ensemble avec nos clients et notre réseau. L'intelligence collective est au cœur de notre approche." },
];

const EQUIPE = [
  { nom: "Alexis Janicot", init: "AJ", img: alexisJanicotImg, role: "Fondateur et dirigeant · Toulouse (France)" },
  { nom: "Aymane Abdennour", init: "AA", img: aymaneAbdennourImg, role: "Chargé de développement de l'IA · Toulouse (France)" },
  { nom: "Julienne Mukabucyana", init: "JM", img: julienneMukabucyanaImg, role: "Directrice du centre de formation · Toulouse (France)" },
  { nom: "Yasmine Arezki", init: "YA", img: yasmineArezkiImg, role: "Directrice du pôle d'expertise · Toulouse (France)" },
  { nom: "Bouchaib Mernari", init: "BM", img: bouchaibMernariImg, role: "Membre du comité scientifique" },
  { nom: "Géraldine Le Caër", init: "GL", img: geraldineLeCaerImg, role: "Membre du comité de mission" },
  { nom: "Claire Goursau", init: "CG", img: claireGoursauImg, role: "Membre du comité de mission" },
  { nom: "Muhannad Alfgi", init: "MA", img: muhannadAlfgiImg, role: "Chargé de financements de projets · Toulouse (France)" },
  { nom: "Alain Janicot", init: "AJ", img: alainJanicotImg, role: "Responsable administratif · Paris (France)" },
  { nom: "Khalid Ezzemani", init: "KE", img: khalidEzzemaniImg, role: "Ambassadeur Mare Nostrum à Casablanca (Maroc)" },
  { nom: "Aristide-Eliezer Gnangue-Bongoma", init: "AG", img: aristideEliezerGnangueBongomaImg, role: "Ambassadeur Mare Nostrum à Brazzaville (République du Congo)" },
  { nom: "Marie-Carolle Marcelin", init: "MM", img: marieCarolleMarcelinImg, role: "Ambassadrice Mare Nostrum à Toulouse (France)" },
  { nom: "Lamine Ndiaye", init: "LN", img: lamineNdiayeImg, role: "Ambassadeur Mare Nostrum à Dakar (Sénégal)" },
];

const CHIFFRES = [
  { v: "24", l: "Entreprises", s: "accompagnées" },
  { v: "17+", l: "Projets étudiants", s: "accompagnés" },
  { v: "70%", l: "Entreprises à impact", s: "17 organisations" },
  { v: "93%", l: "Prise de décision", s: "accélérée" },
  { v: "95%", l: "Satisfaction", s: "satisfaits/très satisfaits" },
  { v: "55%", l: "Projet à temps plein", s: "avec satisfaction" },
  { v: "210+", l: "Mises en relation", s: "professionnelles" },
  { v: "32", l: "Projets collaboratifs", s: "initiés" },
  { v: "135+", l: "Experts", s: "mobilisables" },
  { v: "2000", l: "Années d'expérience", s: "cumulées experts" },
  { v: "358h", l: "Formation", s: "dispensées" },
  { v: "36%", l: "Néo-entrepreneurs", s: "accompagnés" },
  { v: "12", l: "Pays", s: "d'intervention" },
];

const PAYS_INTERVENTION = ["🇫🇷 France", "🇲🇦 Maroc", "🇹🇳 Tunisie", "🇩🇿 Algérie", "🇸🇳 Sénégal", "🇨🇮 Côte d'Ivoire", "🇧🇯 Bénin", "🇨🇲 Cameroun", "🇧🇫 Burkina Faso", "🇨🇩 RD Congo", "🇪🇬 Égypte", "🇨🇦 Canada"];

const RESEAU = [
  { flag: "🇫🇷", pays: "France", sous: "Toulouse · Paris" },
  { flag: "🇲🇦", pays: "Maroc", sous: "Casablanca" },
  { flag: "🇹🇳", pays: "Tunisie", sous: "Réseau experts" },
  { flag: "🇩🇿", pays: "Algérie", sous: "Réseau experts" },
  { flag: "🇸🇳", pays: "Sénégal", sous: "Réseau experts" },
  { flag: "🇨🇮", pays: "Côte d'Ivoire", sous: "Réseau experts" },
  { flag: "🇧🇯", pays: "Bénin", sous: "Réseau experts" },
  { flag: "🇨🇲", pays: "Cameroun", sous: "Réseau experts" },
  { flag: "🇧🇫", pays: "Burkina Faso", sous: "Réseau experts" },
  { flag: "🇨🇩", pays: "RD Congo", sous: "Réseau experts" },
  { flag: "🇪🇬", pays: "Égypte", sous: "Réseau experts" },
  { flag: "🇨🇦", pays: "Canada", sous: "Réseau experts" },
];

const PARTENAIRES: { logo: string; alt: string; href?: string }[] = [
  { logo: hufLogo, alt: "HUF - Partenaire Mare Nostrum accompagnement entrepreneuriat Toulouse" },
  { logo: bidayaLogo, alt: "Bidaya - Partenaire Mare Nostrum entrepreneuriat Maroc Casablanca" },
  { logo: toulouseWayLogo, alt: "Toulouse Way - Partenaire écosystème entrepreneurial Toulouse Occitanie" },
  { logo: airbusLogo, alt: "Airbus Développement - Partenaire innovation entreprises Toulouse Aerospace" },
  { logo: roseLabLogo, alt: "Rose Lab - Partenaire incubateur startups entreprises à impact" },
  { logo: cpme31Logo, alt: "CPME 31 Haute-Garonne - Confédération PME entrepreneurs Toulouse" },
  { logo: creditMutuelLogo, alt: "Crédit Mutuel - Partenaire financement entrepreneurs PME" },
  { logo: toulecoLogo, alt: "Touleco - Média économique Toulouse Occitanie partenaire Mare Nostrum", href: "https://www.touleco.fr/" },
  { logo: imaginationsFertilesLogo, alt: "Imaginations Fertiles - Partenaire créativité innovation entrepreneuriale", href: "https://www.imaginationsfertiles.fr/" },
  { logo: emergingBusinessLogo, alt: "Emerging Business Factory - Accélérateur startups scale-ups Toulouse", href: "https://emergingbusinessfactory.com/" },
  { logo: moovjeeLogo, alt: "Moovjee - Mouvement jeunes entrepreneurs France accompagnement création", href: "https://www.moovjee.fr/" },
];


const About = () => {
  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead 
        title="À propos de Mare Nostrum, société à mission à Toulouse" 
        description="Mare Nostrum, société à mission fondée en 2023 à Toulouse, créatrice du programme Niteo. Une équipe d'experts au service des entrepreneurs." 
        keywords="mare nostrum, a propos, equipe, entrepreneuriat toulouse, niteo toulouse, programme niteo, entrepreneuriat afrique, societe a mission, toulouse, cabinet conseil, entrepreneuriat impact, francophonie, afrique, maghreb, incubateur toulouse" 
        
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Mare Nostrum",
          "foundingDate": "2023",
          "description": "Société à mission, cabinet conseil entrepreneuriat à impact. 24 entreprises accompagnées, 135+ experts dans 11 pays francophonie.",
          "url": "https://www.marenostrum.tech",
          "logo": "https://www.marenostrum.tech/logo-mare-nostrum.png",
          "address": [
            {
              "@type": "PostalAddress",
              "addressLocality": "Toulouse",
              "addressRegion": "Occitanie",
              "addressCountry": "FR"
            },
            {
              "@type": "PostalAddress",
              "addressLocality": "Paris",
              "addressCountry": "FR"
            },
            {
              "@type": "PostalAddress",
              "addressLocality": "Casablanca",
              "addressCountry": "MA"
            }
          ],
          "founders": [
            {
              "@type": "Person",
              "name": "Alexis Janicot",
              "jobTitle": "Fondateur et Dirigeant"
            },
            {
              "@type": "Person",
              "name": "Aymane Abdennour",
              "jobTitle": "Fondateur de Veluo by Mare Nostrum"
            }
          ],
          "employee": [

            {
              "@type": "Person",
              "name": "Khalid Ezzemani",
              "jobTitle": "Ambassadeur Mare Nostrum",
              "workLocation": "Casablanca, Maroc"
            },
            {
              "@type": "Person",
              "name": "Alain Janicot",
              "jobTitle": "Co-Fondateur",
              "workLocation": "Paris"
            },
            {
              "@type": "Person",
              "name": "Julienne Mukabucyana",
              "jobTitle": "Directrice du centre de formation",
              "workLocation": "Toulouse, France"
            },
            {
              "@type": "Person",
              "name": "Yasmine Arezki",
              "jobTitle": "Directrice du pôle d'expertise",
              "workLocation": "Toulouse, France"
            },
            {
              "@type": "Person",
              "name": "Muhannad Alfgi",
              "jobTitle": "Chargé de financements de projets",
              "workLocation": "Toulouse, France"
            },
            {
              "@type": "Person",
              "name": "Marie-Carolle Marcelin",
              "jobTitle": "Ambassadrice Mare Nostrum",
              "workLocation": "Toulouse, France"
            },
            {
              "@type": "Person",
              "name": "Lamine Ndiaye",
              "jobTitle": "Ambassadeur Mare Nostrum",
              "workLocation": "Dakar, Sénégal"
            },
            {
              "@type": "Person",
              "name": "Aristide-Eliezer Gnangue-Bongoma",
              "jobTitle": "Ambassadeur Mare Nostrum",
              "workLocation": "Brazzaville, République du Congo"
            },
            {
              "@type": "Person",
              "name": "Claire Goursau",
              "jobTitle": "Membre du comité de mission"
            },
            {
              "@type": "Person",
              "name": "Bouchaib Mernari",
              "jobTitle": "Membre du comité scientifique"
            },
            {
              "@type": "Person",
              "name": "Géraldine Le Caër",
              "jobTitle": "Membre du comité de mission"
            }
          ],
          "knowsAbout": [
            "Entrepreneuriat à impact",
            "Innovation sociale",
            "Éducation entrepreneuriale",
            "Accompagnement croissance startup",
            "Entreprise à mission",
            "Développement Afrique francophone"
          ],
          "slogan": "Sécurisons la trajectoire et l'impact des néo-entrepreneurs",
          "numberOfEmployees": {
            "@type": "QuantitativeValue",
            "value": "7"
          }
        }}
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* Héros */}
      <PageHero
        eyebrow="Notre histoire · 2023"
        title="À propos de Mare Nostrum"
        subtitle="Construire l'avenir avec les entrepreneurs d'aujourd'hui"
      />

      {/* 1. Histoire : titre collant à gauche, récit à droite */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="mn-eyebrow-turquoise mb-4" data-r>Nos origines</div>
              <h2 className="mn-titre-section" data-r>Notre histoire</h2>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xl md:text-2xl leading-snug text-muted-foreground" data-r>
              Mare Nostrum est née en 2023 à Toulouse d'une conviction forte : <strong className="text-foreground">l'entrepreneuriat
              à impact est le levier de transformation de nos sociétés</strong>.
            </p>
            <p className="text-base md:text-lg text-muted-foreground" data-r>
              Fondée par des entrepreneurs et des pédagogues passionnés, notre entreprise s'est donnée pour mission
              d'accompagner celles et ceux qui veulent construire un monde plus juste, plus durable et plus inclusif.
            </p>
            <p className="text-base md:text-lg text-muted-foreground" data-r>
              Implantés à <strong className="text-foreground">Toulouse, Paris et Casablanca</strong>, nous agissons au cœur de la francophonie
              entrepreneuriale pour créer des ponts entre les territoires et accélérer l'impact des projets qui comptent.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Raison d'être : bento asymétrique, une grande carte à bord vivant + deux */}
      <section className="mn-section relative" style={{ background: "radial-gradient(ellipse 60% 50% at 80% 0%, hsl(var(--mn-turquoise) / 0.08), transparent 70%)" }}>
        <div className="mn-cadre">
          <div className="max-w-3xl mb-12 md:mb-16">
            <div className="mn-eyebrow-turquoise mb-4" data-r>Société à mission</div>
            <h2 className="mn-titre-section mb-5" data-r>Notre raison d'être</h2>
            <p className="mn-chapo" data-r>
              Société à mission, familiale et interculturelle, nous existons pour :
            </p>
          </div>
          <div className="grid gap-4 md:gap-5 lg:grid-cols-3 lg:grid-rows-2">
            <div className="mn-bento mn-spot group p-8 md:p-10 lg:col-span-2 lg:row-span-2 flex flex-col justify-between min-h-[320px] mn-bord-vivant" data-r>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-turquoise/15 text-turquoise transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Target className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <h3 className="mn-titre-carte mb-4 text-foreground">Sécuriser les trajectoires</h3>
                <p className="text-lg text-muted-foreground max-w-md">
                  Accompagner les entreprises à impact dans leur croissance et leur passage à l'échelle
                </p>
              </div>
            </div>
            <div className="mn-bento mn-spot group p-8 flex flex-col gap-6" data-r>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/15 text-turquoise transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="mn-titre-carte mb-3 text-foreground">Renforcer la coopération</h3>
                <p className="text-muted-foreground">
                  Créer des espaces de collaboration et d'intelligence collective entre entrepreneurs
                </p>
              </div>
            </div>
            <div className="mn-bento mn-spot group p-8 flex flex-col gap-6" data-r>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/15 text-turquoise transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="mn-titre-carte mb-3 text-foreground">Protéger le vivant</h3>
                <p className="text-muted-foreground">
                  Encourager les projets qui incluent les publics vulnérables et protègent l'environnement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Valeurs : liste à filets, numérotée, titre collant */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="mn-eyebrow-turquoise mb-4" data-r>Ce qui nous guide</div>
              <h2 className="mn-titre-section" data-r>Nos valeurs</h2>
            </div>
          </div>
          <ul className="lg:col-span-8 border-t border-foreground/10">
            {VALEURS.map((v, i) => (
              <li key={v.title} className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-foreground/10 py-7 md:py-9 transition-colors hover:bg-foreground/[0.03] md:px-4 -mx-0 md:-mx-4" data-r>
                <span className="font-mono text-sm tabular-nums text-turquoise pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2 text-foreground transition-transform duration-300 group-hover:translate-x-1">{v.title}</h3>
                  <p className="text-base md:text-lg text-muted-foreground max-w-xl">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Équipe : mur de portraits à filets */}
      <section className="mn-section" style={{ background: "radial-gradient(ellipse 50% 40% at 15% 100%, hsl(var(--mn-turquoise) / 0.07), transparent 70%)" }}>
        <div className="mn-cadre">
          <div className="max-w-3xl mb-12 md:mb-16">
            <div className="mn-eyebrow-turquoise mb-4" data-r>Les visages de Mare Nostrum</div>
            <h2 className="mn-titre-section" data-r>Notre équipe</h2>
          </div>
          <div className="mn-grille-filets grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPE.map((m, i) => {
              const vedette = i < 3;
              return (
              <div key={m.nom} className={`mn-spot group p-6 md:p-8 flex items-start gap-5 transition-colors hover:bg-foreground/[0.04] ${vedette ? "sm:col-span-2 flex-col sm:flex-row sm:items-center sm:gap-8" : "flex-col"}`} data-r>
                <Avatar className={`shrink-0 ring-1 ring-foreground/15 transition-all duration-300 group-hover:ring-turquoise group-hover:scale-105 ${vedette ? "h-32 w-32 md:h-40 md:w-40" : "h-28 w-28 md:h-32 md:w-32"}`}>
                  <AvatarImage src={m.img} alt={m.nom} className="object-cover" />
                  <AvatarFallback>{m.init}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <h3 className={`font-semibold leading-snug mb-1 text-foreground break-words ${vedette ? "text-2xl" : "text-lg"}`}>{m.nom}</h3>
                  <p className="text-sm text-muted-foreground">{m.role}</p>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Rayonnement : photo qui s'ouvre à côté du texte */}
      <section className="mn-section">
        <div className="mn-cadre grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="mn-titre-section mb-6" data-r>Notre rayonnement</h2>
            <p className="mn-chapo" data-r>
              Présents sur la scène internationale pour porter notre vision de l'entrepreneuriat à impact
            </p>
          </div>
          <figure className="overflow-hidden rounded-[18px] border border-foreground/10 bg-card" data-r="masque">
            <img loading="lazy" decoding="async" src={francophonieScientiqueImg} alt="Alexis Janicot présent à la 5e Semaine mondiale de la Francophonie scientifique organisée par l'AUF" className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.03]" />
            <figcaption className="border-t border-foreground/10 p-4 text-sm text-muted-foreground">
              5e Semaine mondiale de la Francophonie scientifique organisée par l'AUF
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6. Chiffres clés : chiffres géants à filets, compteurs */}
      <section className="mn-section" style={{ background: "radial-gradient(ellipse 60% 45% at 50% 0%, hsl(var(--mn-turquoise) / 0.12), transparent 70%), hsl(var(--mn-nuit))" }}>
        <div className="mn-cadre">
          <div className="max-w-3xl mb-12 md:mb-16">
            <div className="mn-eyebrow-turquoise mb-4" data-r>Impact mesuré</div>
            <h2 className="mn-titre-section mb-5" data-r>Nos chiffres clés</h2>
            <p className="mn-chapo" data-r>
              Depuis 2023, Mare Nostrum accompagne entrepreneurs et établissements avec impact et excellence
            </p>
          </div>
          <div className="mn-grille-filets grid-cols-2 lg:grid-cols-4 lg:[grid-auto-flow:dense]">
            {CHIFFRES.map((c, i) => (
              <div key={c.v + c.l} className={`mn-spot p-6 md:p-8 flex flex-col gap-3 ${i === 0 || i === 6 || i === 12 ? "lg:col-span-2" : ""}`} data-r>
                <div className="mn-chiffre" data-compte>{c.v}</div>
                <div>
                  <div className="font-medium text-foreground">{c.l}</div>
                  <div className="text-sm text-muted-foreground">{c.s}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <p className="text-sm text-muted-foreground mb-4 font-medium">Nos pays d'intervention</p>
            <div className="flex flex-wrap gap-2.5 max-w-4xl">
              {PAYS_INTERVENTION.map((p) => (
                <span key={p} className="rounded-lg border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 text-sm text-foreground transition-colors hover:border-turquoise/50 hover:bg-turquoise/10">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Réseau : panneau à bord vivant + grille de pays */}
      <section className="mn-section">
        <div className="mn-cadre">
          <div className="mn-panneau mn-bord-vivant p-8 md:p-14 lg:p-16" data-r>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-turquoise/15 text-turquoise">
                  <Globe className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mn-titre-section mb-6">
                  Un réseau d'experts au service de votre réussite
                </h2>
                <p className="text-xl text-muted-foreground mb-6">
                  <strong className="text-foreground">135+ experts</strong> avec <strong className="text-foreground">2000 années d'expérience cumulées</strong> mobilisables en France, au Maghreb, en Afrique subsaharienne et au Canada
                </p>
                <p className="text-base md:text-lg text-muted-foreground">
                  Consultants, formateurs, entrepreneurs expérimentés, investisseurs... Notre réseau pluridisciplinaire
                  et multiculturel dans 11 pays est notre force pour vous accompagner avec excellence sur tous les sujets.
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {RESEAU.map((r) => (
                  <div key={r.pays} className="mn-spot group rounded-xl border border-foreground/10 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-turquoise/50" data-r="echelle">
                    <div className="text-3xl mb-2" aria-hidden="true">{r.flag}</div>
                    <h3 className="font-semibold text-foreground">{r.pays}</h3>
                    <p className="text-sm text-muted-foreground">{r.sous}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Partenaires : titre + bandeau défilant de tuiles ivoire */}
      <section className="mn-section-serree overflow-hidden">
        <div className="mn-cadre mb-10 md:mb-14 max-w-3xl mx-0 md:mx-auto md:ml-[max(0px,calc((100vw-1280px)/2))]">
          <h2 className="mn-titre-section mb-5" data-r>Nos Partenaires et Référents</h2>
          <p className="mn-chapo" data-r>Ils nous font confiance et contribuent à notre mission</p>
        </div>
        <div className="mn-marquee mn-marquee-mask overflow-hidden motion-reduce:overflow-x-auto" data-r>
          <div className="mn-marquee-track flex w-max animate-scroll motion-reduce:animate-none gap-4 pr-4">
            {[0, 1].map((copie) => PARTENAIRES.map((p) => {
              const tuile = (
                <div className="flex h-24 w-44 md:w-52 shrink-0 items-center justify-center rounded-xl bg-ivory p-5 transition-transform duration-300 group-hover:-translate-y-1">
                  <img loading="lazy" decoding="async" src={p.logo} alt={p.alt} className="max-h-14 max-w-full object-contain" />
                </div>
              );
              return p.href ? (
                <a key={copie + p.alt} href={p.href} target="_blank" rel="noopener noreferrer" className="group block shrink-0 rounded-xl" tabIndex={copie ? -1 : undefined} aria-hidden={copie ? true : undefined}>{tuile}</a>
              ) : (
                <div key={copie + p.alt} className="group shrink-0" aria-hidden={copie ? true : undefined}>{tuile}</div>
              );
            }))}
          </div>
        </div>
      </section>

      {/* 9. Appel final */}
      <section className="mn-section relative overflow-hidden">
        <div className="mn-fond-heros" aria-hidden="true"><span className="mn-faisceau" style={{ left: "30%" }} /></div>
        <div className="mn-cadre relative z-10">
          <div className="max-w-3xl">
            <h2 className="mn-titre-section mb-6" data-r>
              Envie de rejoindre l'aventure ?
            </h2>
            <p className="mn-chapo mb-10" data-r>
              Que vous soyez une école ou un entrepreneur, commençons à construire ensemble
            </p>
            <div data-r>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">
                  Prendre contact
                  <ArrowRight className="ml-2 h-5 w-5" />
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
export default About;
