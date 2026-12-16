import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import atelierRose from "@/assets/atelier-rose.jpg";
import fresque1 from "@/assets/fresque-1.jpg";
import { Button } from "@/components/ui/button";

import FicheFormation, { ContactFiche } from "@/components/FicheFormation";
import ylookProgramme from "@/assets/ylook-programme.jpg";

const MastermindNeoEntrepreneurs = () => {
  const brochureButton = (
    <Button asChild size="lg" variant="secondary">
      <Link to="/contact">Demander de recevoir la fiche formation détaillée<Download className="ml-2 h-5 w-5" /></Link>
    </Button>
  );

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <EnhancedSEOHead
        title="Mastermind néo-entrepreneurs à Toulouse | Mare Nostrum"
        description="Formation de 56 h sur 12 mois à Toulouse pour créateurs d'entreprise : codéveloppement, mentorat individuel et entrepreneur invité à chaque session."
        keywords="mastermind entrepreneur Toulouse, codéveloppement dirigeant, mentorat entrepreneur, formation créateur entreprise, repreneur entreprise"
        structuredData={{ "@context": "https://schema.org", "@type": "Course", name: "Mastermind néo-entrepreneurs", description: "Parcours de 12 mois en petit groupe destiné aux porteurs de projet et créateurs d'entreprise, combinant codéveloppement et mentorat individuel.", provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech" }, educationalLevel: "Porteurs de projet et créateurs d'entreprise", timeRequired: "PT56H", locationCreated: { "@type": "Place", name: "Toulouse" } }}
      />
      <Header />
      <PageHero size="sm" fond={ylookProgramme} visuel={<HeroPhoto srcs={[atelierRose, fresque1]} />} breadcrumbs={<Breadcrumbs items={[{ label: "Centre de formation", href: "/education" }, { label: "Mastermind néo-entrepreneurs", href: "/mastermind" }]} />} eyebrow="Présentiel · Toulouse" title="Mastermind néo-entrepreneurs" subtitle="Parcours de 12 mois en petit groupe pour résoudre ses problématiques de jeune dirigeant par le codéveloppement, avec un entrepreneur invité à chaque session." ctas={brochureButton} />

      <main id="contenu" className="flex-1">
        <FicheFormation
          eyebrow="Le programme en un coup d'œil"
          titre="Mastermind néo-entrepreneurs"
          vedettes={[
            { title: "Durée et format", children: <><p>56 h sur 12 mois, en présentiel à Toulouse : 48 h en collectif (11 demi-journées de 4 h, une session d'interconnaissance et un bilan à mi-parcours de 2 h chacun) et 8 h en individuel (diagnostic, micro-mentorat mensuel, bilan final).</p></> },
            { title: "Tarif", children: <><p>2 400 € HT par participant. Exonération de TVA (art. 261-4-4° a du CGI). Prise en charge au titre de la formation professionnelle : devis à la demande.</p></> },
            { title: "Accès et délai", children: <><p>Sur candidature, après entretien et diagnostic individuel. Délai minimum de 14 jours entre l'inscription et l'entrée en formation.</p></> },
          ]}
          lignes={[
            { title: "Les publics", children: <><p>Porteurs de projet et créateurs d'entreprise. Groupe de 10 participants maximum, aux maturités variées : idéation, lancement et croissance.</p></> },
            { title: "Objectifs", children: <><p>À l'issue du parcours, le participant sera capable de :</p><ul className="list-disc pl-5 space-y-1.5"><li>structurer et piloter l'avancement de son projet ;</li><li>mobiliser le codéveloppement pour résoudre ses problématiques et celles de ses pairs ;</li><li>consolider ses compétences de jeune dirigeant ;</li><li>mobiliser les ressources de l'écosystème entrepreneurial.</li></ul></> },
            { title: "Prérequis", children: <><p>Aucun diplôme requis. Être engagé dans une création ou une reprise d'entreprise.</p></> },
            { title: "Résultats", children: <><p>Taux de satisfaction : 93 % des participants recommandent nos formations.</p></> },
            { title: "Méthodes", children: <><p>Codéveloppement professionnel, entrepreneur invité à chaque session, micro-mentorat individuel mensuel et groupe d'échanges en ligne.</p></> },
            { title: "Évaluation", children: <><p>Diagnostic initial, objectifs à 6 et 12 mois, suivi des engagements, bilan de fin de parcours, évaluations de satisfaction et attestation de fin de formation.</p></> },
            { title: "Handicap", children: <><p>Formation accessible aux personnes en situation de handicap ; les aménagements sont étudiés au cas par cas.</p><a href="mailto:handicap@marenostrum.tech" className="inline-flex text-turquoise-texte underline underline-offset-4 font-semibold hover:opacity-80">Référent handicap : handicap@marenostrum.tech</a></> },
          ]}
        />
        <ContactFiche bouton={brochureButton} />
      </main>
      <Footer />
    </div>
  );
};

export default MastermindNeoEntrepreneurs;
