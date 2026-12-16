import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, CheckCircle2, GraduationCap, Users, Lightbulb, Trophy, BookOpen, Calendar, Target, Clock, Award, Mic, Rocket, Globe, Briefcase, Star, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import StructuredData from "@/components/StructuredData";
import NiteoHeader from "@/components/NiteoHeader";

import logoNiteo from "@/assets/niteo/logo-niteo-2026.png";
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

const CTA_URL = "https://airtable.com/appZ8ykNuUOv89ou0/shrxZTmKppjTEHTjE";

function NiteoNotify() {
  const [email, setEmail]   = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    const { error } = await supabase.functions.invoke("newsletter-signup", {
      body: { nom: email.split("@")[0], email, projet: "Niteo 4ème édition" },
    });
    setStatus(error ? "error" : "done");
  };

  return (
    <section
      className="py-16 md:py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(var(--mn-nuit)) 0%, hsl(var(--mn-ink)) 100%)" }}
    >
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--mn-turquoise) / 0.15) 0%, transparent 60%)" }} />
      {/* Stripe */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 22px, hsl(var(--mn-turquoise) / 0.04) 22px 23px)" }} />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-turquoise/30 bg-turquoise/10 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-turquoise animate-pulse" style={{ color: "hsl(var(--mn-turquoise))" }} />
          <span className="text-sm font-semibold" style={{ color: "hsl(var(--mn-turquoise))" }}>
            4ème édition · Coming Soon
          </span>
        </div>

        <h2 className="mn-titre-section text-primary-foreground mb-3">
          Soyez notifié(e) pour la 4ème édition
        </h2>
        <p className="text-primary-foreground/60 text-sm mb-8 max-w-md mx-auto">
          Candidatures ouvertes en priorité aux inscrits. Gratuit, 50h, Demo Day.
        </p>

        {status === "done" ? (
          <div role="status" aria-live="polite" className="flex items-center justify-center gap-2 text-sm font-medium" style={{ color: "hsl(var(--mn-turquoise))" }}>
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            C'est noté - on vous prévient en premier !
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              ref={inputRef}
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="votre@email.fr"
              className="flex-1 h-11 rounded-sm px-4 text-sm bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-turquoise/60 transition-colors"
              style={{ minHeight: "44px" }}
            />
            <Button
              type="submit"
              size="sm"
              disabled={status === "loading"}
              className="shrink-0 cursor-pointer"
              style={{ background: "hsl(var(--mn-turquoise))", color: "hsl(var(--mn-ink))", minHeight: "44px" }}
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>Me notifier <ArrowRight className="ml-1 h-4 w-4" /></>
              )}
            </Button>
          </form>
        )}
        {status === "error" && (
          <p className="text-destructive text-xs mt-3">Une erreur est survenue, réessayez.</p>
        )}
      </div>
    </section>
  );
}

const CountdownTimer = ({ targetDate }: { targetDate: Date }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-1.5 text-primary-foreground/80 text-xs font-mono">
      <Clock className="h-3.5 w-3.5" />
      <span className="text-primary-foreground/60">Il reste</span>
      <span className="tabular-nums">{timeLeft.days}j {String(timeLeft.hours).padStart(2, "0")}:{String(timeLeft.mins).padStart(2, "0")}:{String(timeLeft.secs).padStart(2, "0")}</span>
    </div>
  );
};

const SEO = {
  title: "Niteo Toulouse 2026 · Programme d'entrepreneuriat étudiant gratuit | Mare Nostrum",
  description: "Niteo Toulouse : programme gratuit de 50h pour étudiants et jeunes diplômés. Coaching individuel, e-learning, ateliers collectifs et Demo Day devant 30 décideurs. +10 000 € de dotations. Candidatures ouvertes en liste d'attente.",
  keywords: "Niteo, Niteo Toulouse, Niteo 2026, programme Niteo, entrepreneuriat étudiant Toulouse, entrepreneuriat étudiant, incubateur étudiant Toulouse, accélérateur étudiant, programme gratuit entrepreneuriat, Demo Day Toulouse, Mare Nostrum, soft skills entrepreneuriat, jeunes diplômés Toulouse, startup étudiante, créer son entreprise étudiant",
  canonical: "https://niteo.marenostrum.tech/",
  image: "https://www.marenostrum.tech/favicon.png",
};

const useNiteoSEO = () => {
  useEffect(() => {
    document.title = SEO.title;
    document.documentElement.lang = "fr";

    const setMeta = (key: string, value: string, asProperty = false) => {
      const attr = asProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setMeta("description", SEO.description);
    setMeta("keywords", SEO.keywords);
    setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1");
    setMeta("googlebot", "index, follow, max-snippet:-1, max-image-preview:large");

    setMeta("og:type", "website", true);
    setMeta("og:url", SEO.canonical, true);
    setMeta("og:title", SEO.title, true);
    setMeta("og:description", SEO.description, true);
    setMeta("og:image", SEO.image, true);
    setMeta("og:locale", "fr_FR", true);
    setMeta("og:site_name", "Niteo Toulouse · Mare Nostrum", true);

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:url", SEO.canonical);
    setMeta("twitter:title", SEO.title);
    setMeta("twitter:description", SEO.description);
    setMeta("twitter:image", SEO.image);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SEO.canonical);
  }, []);
};

const NiteoCandidature = () => {
  useNiteoSEO();
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Niteo Toulouse 2026 - Programme Entrepreneuriat Étudiant Gratuit",
      "description": "Programme d'accélération entrepreneuriale gratuit de 50h pour étudiants et jeunes diplômés à Toulouse. Développe tes soft skills, coaching individuel sur mesure, plateforme e-learning dédiée, Demo Day devant 30 décideurs. +10 000 EUR de dotations. 95 projets déjà accompagnés.",
      "provider": {
        "@type": "Organization",
        "name": "Mare Nostrum",
        "sameAs": "https://www.marenostrum.tech"
      },
      "isAccessibleForFree": true,
      "educationalLevel": "Higher Education",
      "teaches": ["Entrepreneuriat", "Business model", "Pitch", "Leadership", "Startup", "Soft skills", "Innovation", "Coaching"],
      "inLanguage": "fr",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "startDate": "2026-04-11",
        "endDate": "2026-06-16",
        "courseMode": "Blended",
        "location": {
          "@type": "Place",
          "name": "Toulouse",
          "address": { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressCountry": "FR" }
        }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Niteo Demo Day 2026",
      "startDate": "2026-06-16",
      "endDate": "2026-06-16",
      "eventStatus": "https://schema.org/EventScheduled",
      "image": "https://www.marenostrum.tech/favicon.png",
      "performer": { "@type": "Organization", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" },
      "location": { "@type": "Place", "name": "Toulouse", "address": { "@type": "PostalAddress", "addressLocality": "Toulouse", "addressCountry": "FR" } },
      "organizer": { "@type": "Organization", "name": "Mare Nostrum", "url": "https://www.marenostrum.tech" },
      "description": "Pitch devant 30 décideurs et +10 000 EUR de dotations pour les meilleurs projets étudiants."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Le programme Niteo est-il vraiment gratuit ?", "acceptedAnswer": { "@type": "Answer", "text": "Oui, Niteo est 100% gratuit pour les étudiants. Aucun frais d'inscription ni de participation. Le programme est financé par nos partenaires institutionnels et privés." } },
        { "@type": "Question", "name": "Dois-je déjà avoir un projet pour candidater ?", "acceptedAnswer": { "@type": "Answer", "text": "Non. Tu peux rejoindre Niteo avec une simple idée ou même juste l'envie d'entreprendre. Le programme t'accompagne de l'idée au pitch." } },
        { "@type": "Question", "name": "Quels sont les critères de sélection ?", "acceptedAnswer": { "@type": "Answer", "text": "Motivation, engagement, capacité à travailler en équipe. Pas besoin de compétences techniques spécifiques. Tout dossier incomplet sera éliminé." } },
        { "@type": "Question", "name": "Puis-je continuer mes études en parallèle ?", "acceptedAnswer": { "@type": "Answer", "text": "Absolument. Le programme est conçu pour s'articuler avec ton emploi du temps étudiant : e-learning flexible en semaine, ateliers le samedi." } },
        { "@type": "Question", "name": "Qu'est-ce que le Demo Day ?", "acceptedAnswer": { "@type": "Answer", "text": "Le Demo Day est la journée finale où tu pitches ton projet devant 30 décideurs toulousains (entrepreneurs, investisseurs, institutionnels). Les meilleurs projets se partagent +10 000 EUR de dotations." } },
        { "@type": "Question", "name": "Niteo développe-t-il vraiment mes soft skills ?", "acceptedAnswer": { "@type": "Answer", "text": "Oui. Au-delà du business, Niteo développe tes compétences en leadership, prise de parole, gestion de projet et travail en équipe. C'est une expérience concrète qui compte sur ton CV." } },
        { "@type": "Question", "name": "Combien de projets ont déjà été accompagnés ?", "acceptedAnswer": { "@type": "Answer", "text": "Niteo a déjà accompagné 95 projets étudiants. Rejoins la communauté des entrepreneurs francophones à impact portée par Mare Nostrum." } },
      ]
    }
  ];

  const scrollToCTA = () => {
    window.open(CTA_URL, "_blank", "noopener,noreferrer");
  };

  const profiles = [
    { icon: <GraduationCap className="h-7 w-7" />, label: "Licence", desc: "Tu es en cycle licence et tu veux entreprendre" },
    { icon: <BookOpen className="h-7 w-7" />, label: "Master", desc: "Tu es en master et tu veux lancer ton projet" },
    { icon: <Award className="h-7 w-7" />, label: "Jeune diplômé", desc: "Diplômé depuis moins de 2 ans, tu veux te lancer" },
    { icon: <Lightbulb className="h-7 w-7" />, label: "Porteur d'idée", desc: "Tu as une idée mais tu ne sais pas par où commencer" },
    { icon: <Rocket className="h-7 w-7" />, label: "Motivé", desc: "Tu n'as pas encore d'idée mais l'entrepreneuriat t'attire" },
  ];

  const parcours = [
    { icon: <BookOpen className="h-7 w-7 text-primary-foreground" />, hours: "19h", title: "E-learning", desc: "Plateforme e-learning dédiée, accessible à ton rythme, où tu veux" },
    { icon: <Users className="h-7 w-7 text-primary-foreground" />, hours: "24h", title: "Ateliers collectifs", desc: "4 samedis en présentiel avec d'autres étudiants entrepreneurs" },
    { icon: <Target className="h-7 w-7 text-primary-foreground" />, hours: "2h", title: "Coaching individuel sur mesure", desc: "Accompagnement personnalisé avec un coach dédié à ton projet" },
    { icon: <Trophy className="h-7 w-7 text-primary-foreground" />, hours: "1 jour", title: "Demo Day", desc: "Pitch final devant 30 décideurs toulousains · test marché en conditions réelles" },
  ];

  const benefices = [
    "Business model structuré et validé",
    "Test marché en conditions réelles",
    "Proposition de valeur affinée",
    "Stratégie de lancement concrète",
    "Prototype ou MVP fonctionnel",
    "Pitch deck professionnel",
    "Soft skills entrepreneuriales renforcées",
    "Une expérience concrète qui compte sur ton CV",
    "Feedback d'un jury de pros",
    "Accompagnement post-programme 6 mois",
  ];

  const timeline = [
    { date: "Hors délai", label: "Liste d'attente ouverte", icon: <Mic className="h-5 w-5" />, active: true },
    { date: "1-3 avril", label: "Sélection des participants", icon: <Target className="h-5 w-5" /> },
    { date: "11 avril", label: "Atelier collectif 1", icon: <Users className="h-5 w-5" /> },
    { date: "2 mai", label: "Atelier collectif 2", icon: <Users className="h-5 w-5" /> },
    { date: "30 mai", label: "Atelier collectif 3", icon: <Users className="h-5 w-5" /> },
    { date: "13 juin", label: "Atelier collectif 4", icon: <Users className="h-5 w-5" /> },
    { date: "16 juin", label: "Demo Day", icon: <Trophy className="h-5 w-5" /> },
  ];

  const teamMareNostrum = [
    { name: "Alexis Janicot", role: "Président de Mare Nostrum", photo: alexisJanicot },
    { name: "Aymane Abdennour", role: "Chef de projet Niteo", photo: aymaneAbdennour },
    { name: "Géraldine Le Caër", role: "Membre du Comité de mission", photo: geraldinLecaer },
    { name: "Frédérique Bertelet", role: "Ingénieure pédagogique", photo: frederiqueBertelet },
  ];

  const coachs = [
    { name: "Pascal David", role: "Coach stratégie d'entreprise", photo: pascalDavid },
    { name: "Abdallah Hassani", role: "Coach prise de parole", photo: abdallahHassani },
    { name: "Jean Jodeau", role: "Avocat, juriste d'entreprise", photo: jeanJodeau },
    { name: "Claire Virazels", role: "Coach commercialisation", photo: claireVirazels },
    { name: "Christian Turpaud", role: "Coach business model ESS", photo: christianTurpaud },
  ];

  const experts = [
    { name: "Benjamin Lebailly", role: "DG Le Hibou (Next 40)", photo: benjaminLebailly },
    { name: "Jean-Baptiste Prost", role: "Entrepreneur, ambassadeur EDC", photo: jeanBaptisteProst },
    { name: "Ludovic De Gromard", role: "Entrepreneur social, Chance", photo: ludovicDeGromard },
    { name: "Anne-Sophie Alsif", role: "Économiste", photo: anneSophie },
    { name: "Sébastien Boussois", role: "Expert sciences politiques", photo: sebastien },
  ];

  const partners = [
    { src: partnerToulouseMetropole, alt: "Toulouse Métropole" },
    { src: partnerAuf, alt: "AUF" },
    { src: partnerAirbusDev, alt: "Airbus Développement" },
    { src: partnerBanqueInnovation, alt: "Banque de l'Innovation" },
    { src: partnerCreditMutuel, alt: "Crédit Mutuel" },
    { src: partnerReseauEntreprendre, alt: "Réseau Entreprendre" },
    { src: partnerCpme31, alt: "CPME 31" },
    { src: partnerEntreprisesMission, alt: "Entreprises à Mission" },
    { src: partnerEdc, alt: "EDC" },
    { src: partnerBdd, alt: "Bras Droit des Dirigeants" },
    { src: partnerMoovjee, alt: "Moovjee" },
    { src: partnerVenture, alt: "Ventury Avocats" },
    { src: partnerTouleco, alt: "Touleco" },
    { src: partnerRoselab, alt: "Rose Lab" },
    { src: partnerToulouseWay, alt: "Toulouse Way" },
  ];

  const faqs = [
    { q: "Le programme est-il vraiment gratuit ?", a: "Oui, Niteo est 100% gratuit pour les étudiants. Aucun frais d'inscription ni de participation. Le programme est financé par nos partenaires institutionnels et privés." },
    { q: "Dois-je déjà avoir un projet pour candidater ?", a: "Non. Tu peux rejoindre Niteo avec une simple idée ou même juste l'envie d'entreprendre. Le programme t'accompagne de zéro jusqu'au pitch devant des décideurs." },
    { q: "Quels sont les critères de sélection ?", a: "Motivation, engagement et capacité à travailler en équipe. Pas besoin de compétences techniques spécifiques. Attention : tout dossier incomplet sera éliminé." },
    { q: "Puis-je continuer mes études en parallèle ?", a: "Absolument. Le programme est conçu pour s'articuler avec ton emploi du temps : e-learning flexible en semaine, ateliers le samedi. Présence obligatoire en présentiel à Toulouse." },
    { q: "Qu'est-ce que le Demo Day ?", a: "C'est la journée finale où tu pitches ton projet devant 30 décideurs toulousains (entrepreneurs, investisseurs, institutionnels). Les meilleurs projets se partagent +10 000 EUR de dotations et intègrent le Club Mare Nostrum." },
    { q: "Niteo développe-t-il vraiment mes soft skills ?", a: "Oui. Au-delà du business, Niteo développe tes compétences en leadership, prise de parole, gestion de projet et travail en équipe. C'est une expérience concrète qui fait la différence sur ton CV et te prépare au monde professionnel." },
    { q: "Combien de projets ont déjà été accompagnés ?", a: "Niteo a déjà accompagné 95 projets étudiants. Rejoins la communauté des entrepreneurs francophones à impact portée par Mare Nostrum." },
  ];

  const photoRonde = "h-20 w-20 rounded-xl object-cover mx-auto mb-3 ring-1 ring-border";

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <StructuredData data={structuredData} />

      <NiteoHeader />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "10%" }} />
          <span className="mn-faisceau" style={{ left: "50%" }} />
          <span className="mn-faisceau" style={{ left: "80%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <div className="max-w-4xl">
            <img src={logoNiteo} alt="Logo Niteo Toulouse 2026" className="mn-entree mb-8 h-20 md:h-28 w-auto" style={{ ["--i" as string]: 0 }} />
            <div className="mn-annonce mn-entree mb-6 block w-fit" style={{ ["--i" as string]: 1 }}>4ème édition · Toulouse</div>
            <h1 className="mn-titre-heros mn-entree text-foreground mb-6 break-words" style={{ ["--i" as string]: 2 }}>
              Apprends à transformer ton idée en projet qui génère des revenus
            </h1>
            <p className="mn-chapo mn-entree mb-4" style={{ ["--i" as string]: 3 }}>
              Étudiants et jeunes diplômés : développe tes soft skills, structure ton business et teste ton marché en 50h chrono.
            </p>
            <p className="mn-entree text-base text-muted-foreground mb-10 max-w-[62ch]" style={{ ["--i" as string]: 3 }}>
              La 4ème édition de Niteo arrive bientôt. En attendant, viens assister au Demo Day de l'édition en cours le 16 juin 2026.
            </p>
            <div className="mn-cta-row mn-entree" style={{ ["--i" as string]: 4 }}>
              <Button asChild size="lg" variant="secondary">
                <Link to="/reservation">
                  Réserver ma place au Demo Day
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="mn-entree text-muted-foreground text-sm mt-4" style={{ ["--i" as string]: 4 }}>4ème édition - coming soon</p>
          </div>
        </div>
      </section>

      {/* ===== Preuves : bandeau à filets ===== */}
      <section className="border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre">
          <ul className="grid grid-cols-2 md:grid-cols-5">
            {[
              { value: "50h", label: "de programme" },
              { value: "Gratuit", label: "100% financé" },
              { value: "+10 000 EUR", label: "de dotations" },
              { value: "30", label: "décideurs au jury" },
              { value: "95", label: "projets accompagnés" },
            ].map((s, i) => (
              <li key={i} className="py-6 pr-4 md:border-l md:border-border md:pl-6 md:first:border-l-0 md:first:pl-0" data-r>
                <div className="text-2xl md:text-3xl font-bold text-foreground" data-compte>{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== NOTIFY - 4ème édition ===== */}
      <NiteoNotify />

      {/* ===== POUR QUI : titre collant + cartes ===== */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="mn-titre-section !text-[clamp(28px,14px+2vw,40px)] text-foreground mb-5" data-r>
                Pour qui ?
              </h2>
              <p className="mn-chapo mb-4" data-r>
                Niteo s'adresse aux étudiants et jeunes diplômés qui veulent entreprendre à Toulouse
              </p>
              <p className="text-muted-foreground text-sm" data-r>
                Tu cherches à développer tes soft skills d'une façon différente ? Tu as envie d'entreprendre mais tu ne sais pas par où commencer ? Tant que l'entrepreneuriat t'intéresse, c'est le plus important.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {profiles.map((p, i) => (
              <div key={i} className="mn-bento mn-spot group p-6" data-r>
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  {p.icon}
                </span>
                <h3 className="font-bold text-foreground mb-2">{p.label}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TON DEFI EN 50H : heures en chiffres géants ===== */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre py-8 md:py-12">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="mn-titre-section text-foreground" data-r>
              Ton défi en 50h chrono
            </h2>
            <p className="mn-chapo" data-r>
              Un programme intensif et structuré pour passer de l'idée au pitch
            </p>
          </div>
          <div className="mn-grille-filets md:grid-cols-2 lg:grid-cols-4" data-r>
            {parcours.map((item, i) => (
              <div key={i} className="group p-8 md:p-10">
                <span className="mb-8 flex h-10 w-10 items-center justify-center rounded-lg bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-turquoise">
                  {item.icon}
                </span>
                <div className="mn-chiffre mb-5" data-compte>{item.hours}</div>
                <h3 className="mn-titre-carte text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CE QUE TU VAS VIVRE : bento 2x2 ===== */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground max-w-3xl mb-12 md:mb-16" data-r>
            Ce que tu vas vivre concrètement
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { icon: <Users className="h-6 w-6" aria-hidden="true" />, title: "Ateliers collectifs", desc: "Travaille avec d'autres étudiants entrepreneurs motivés. Échanges, entraide et dynamique de groupe pour avancer plus vite." },
              { icon: <Target className="h-6 w-6" aria-hidden="true" />, title: "Coaching individuel sur mesure", desc: "Un coach dédié t'accompagne sur les défis spécifiques de ton projet. 2h de face-à-face pour débloquer les points clés." },
              { icon: <BookOpen className="h-6 w-6" aria-hidden="true" />, title: "Plateforme e-learning", desc: "19h de contenu pédagogique accessible à ton rythme. Business model, marketing, finance, pitch : tout ce qu'il faut pour entreprendre." },
              { icon: <Mic className="h-6 w-6" aria-hidden="true" />, title: "Pitcher devant des décideurs", desc: "Le Demo Day : ta chance de présenter ton projet devant 30 entrepreneurs, investisseurs et institutionnels toulousains." },
            ].map((item, i) => (
              <div key={i} className="mn-bento mn-spot group flex gap-5 p-7 md:p-8" data-r>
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

      {/* ===== A LA CLE ===== */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre py-8 md:py-12">
          <h2 className="mn-titre-section text-foreground mb-12" data-r>
            À la clé
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
            {benefices.map((b, i) => (
              <div key={i} className="mn-panneau flex items-start gap-3 p-5" data-r>
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-turquoise" aria-hidden="true" />
                <span className="text-sm text-foreground">{b}</span>
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="mn-bord-vivant rounded-[20px] p-8 md:p-10" data-r>
              <Trophy className="mb-6 h-10 w-10 text-turquoise" aria-hidden="true" />
              <div className="mn-chiffre mb-3 !text-[clamp(36px,3vw+20px,56px)]">+10 000 EUR</div>
              <p className="text-muted-foreground">de dotations pour les meilleurs projets</p>
            </div>
            <div className="mn-bento mn-spot p-8 md:p-10" data-r>
              <Globe className="mb-6 h-10 w-10 text-turquoise" aria-hidden="true" />
              <div className="mn-titre-carte text-foreground mb-3">Club Mare Nostrum</div>
              <p className="text-muted-foreground">Intégration dans le réseau des entrepreneurs francophones à impact</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CALENDRIER : titre collant + frise ===== */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="mn-titre-section text-foreground mb-5" data-r>
                Calendrier
              </h2>
              <p className="mn-chapo" data-r>
                Du 11 avril au 16 juin 2026 · Toulouse
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="space-y-3">
              {timeline.map((t, i) => (
                <div key={i} className={`group flex items-center gap-4 rounded-2xl border p-4 transition-colors ${t.active ? "border-turquoise/60 bg-turquoise/10" : "border-border bg-[hsl(var(--mn-ivory)/0.03)] hover:border-turquoise/30"}`} data-r>
                  <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-lg ${t.active ? "bg-turquoise text-[hsl(var(--mn-nuit))]" : "bg-turquoise/10 text-turquoise"}`}>
                    {t.icon}
                  </span>
                  <div className="flex-1">
                    <span className="font-bold text-foreground">{t.date}</span>
                    <span className="text-muted-foreground ml-2">{t.label}</span>
                  </div>
                  {i < timeline.length - 1 && (
                    <ChevronRight className="h-4 w-4 text-muted-foreground hidden md:block transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-4" data-r>
              <p className="text-sm text-foreground font-medium">
                Présence obligatoire en présentiel à Toulouse pour tous les ateliers collectifs et le Demo Day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COACHS ET MENTORS : bento ===== */}
      <section className="mn-section-serree border-y border-border bg-[hsl(var(--mn-ink))]">
        <div className="mn-cadre py-8 md:py-12">
          <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="mn-titre-section text-foreground" data-r>
              Tes coachs et mentors
            </h2>
            <p className="mn-chapo" data-r>
              Des professionnels engagés pour t'accompagner dans ton aventure entrepreneuriale
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="mn-bord-vivant flex flex-col items-center justify-center rounded-[20px] p-8 text-center lg:col-span-4" data-r>
              <img src={bertrandSerp} alt="Bertrand Serp, parrain Niteo 2026" className="h-28 w-28 rounded-2xl object-cover mb-4 ring-1 ring-turquoise/40" loading="lazy" />
              <h3 className="text-xl font-bold text-foreground">Bertrand Serp</h3>
              <p className="text-turquoise font-semibold mb-1">Parrain Niteo 2026</p>
              <p className="text-sm text-muted-foreground">Vice-Président Toulouse Métropole en charge du numérique</p>
            </div>

            <div className="mn-bento p-6 md:p-8 lg:col-span-8" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Équipe Mare Nostrum</h3>
              <div className="grid grid-cols-2 gap-6 md:grid-cols-4 text-center">
                {teamMareNostrum.map((m, i) => (
                  <div key={i}>
                    <img src={m.photo} alt={m.name} className={photoRonde} loading="lazy" />
                    <h4 className="font-bold text-sm text-foreground">{m.name}</h4>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-bento p-6 md:p-8 lg:col-span-6" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Coachs</h3>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 text-center">
                {coachs.map((m, i) => (
                  <div key={i}>
                    <img src={m.photo} alt={m.name} className={photoRonde} loading="lazy" />
                    <h4 className="font-bold text-sm text-foreground">{m.name}</h4>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mn-bento p-6 md:p-8 lg:col-span-6" data-r>
              <h3 className="mn-titre-carte text-foreground mb-8">Experts et entrepreneurs conseil</h3>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 text-center">
                {experts.map((m, i) => (
                  <div key={i}>
                    <img src={m.photo} alt={m.name} className={photoRonde} loading="lazy" />
                    <h4 className="font-bold text-sm text-foreground">{m.name}</h4>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PARTENAIRES : tuiles ivoire ===== */}
      <section className="mn-section">
        <div className="mn-cadre">
          <h2 className="mn-titre-section text-foreground mb-12" data-r>
            Nos partenaires
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
            {partners.map((p, i) => (
              <div key={i} className="group flex h-24 items-center justify-center rounded-xl bg-ivory p-4 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none" data-r>
                <img src={p.src} alt={p.alt} className="max-h-full max-w-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DEMO DAY - invité : panneau mis en avant ===== */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <div className="mn-bord-vivant rounded-[20px] p-8 md:p-14" data-r>
            <div className="mn-eyebrow-turquoise mb-3">Mardi 16 juin 2026</div>
            <h2 className="mn-titre-section text-foreground mb-4 max-w-3xl">
              Venez assister au Demo Day en tant qu'invité
            </h2>
            <p className="mn-chapo mb-8">
              Décideurs, professionnels, curieux - assistez aux pitchs des étudiants entrepreneurs.<br />
              Accueil café · Pitchs · Remise des prix · Cocktail · Résidence Baragnon, 14h – 19h30
            </p>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link to="/reservation">
                Réserver ma présence - 25 €
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== FAQ : titre collant + accordéon ===== */}
      <section className="mn-section">
        <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="mn-titre-section !text-[clamp(28px,14px+2vw,40px)] text-foreground lg:sticky lg:top-28" data-r>
              Questions fréquentes
            </h2>
          </div>
          <div className="lg:col-span-8" data-r>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="relative overflow-hidden mn-section text-center">
        <div className="mn-fond-heros" aria-hidden="true">
          <span className="mn-faisceau" style={{ left: "20%" }} />
          <span className="mn-faisceau" style={{ left: "60%" }} />
        </div>
        <div className="mn-cadre relative z-10">
          <h2 className="mn-titre-heros text-foreground mx-auto max-w-4xl mb-6 break-words" data-r>
            La 4ème édition arrive bientôt
          </h2>
          <p className="mn-chapo mx-auto mb-3" data-r>
            95 projets déjà accompagnés · 4 éditions · Toulouse
          </p>
          <p className="text-base text-muted-foreground mx-auto mb-10 max-w-xl" data-r>
            En attendant, viens assister au Demo Day de l'édition actuelle le 16 juin 2026 à la Résidence Baragnon.
          </p>
          <div data-r>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto" style={{ boxShadow: "var(--shadow-cta)" }}>
              <Link to="/reservation">
                Réserver ma place au Demo Day - 25 €
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default NiteoCandidature;
