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

const MastermindDigital = () => {
  const brochureButton = <Button asChild size="lg" variant="secondary"><Link to="/contact">Demander de recevoir la fiche formation détaillée<Download className="ml-2 h-5 w-5" /></Link></Button>;

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <EnhancedSEOHead
        title="Mastermind digital pour jeunes entrepreneurs | Mare Nostrum"
        description="Formation 100 % à distance de 39 h pour jeunes créateurs d'entreprise francophones : codéveloppement, mentorat et réseau international de pairs."
        keywords="mastermind digital entrepreneur, codéveloppement à distance, jeunes entrepreneurs francophones, mentorat entrepreneur en ligne"
        structuredData={{ "@context": "https://schema.org", "@type": "Course", name: "Mastermind digital", description: "Formation 100 % à distance pour jeunes créateurs d'entreprise de l'espace francophone.", provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech" }, timeRequired: "PT39H", courseMode: "online" }}
      />
      <Header />
      <PageHero size="sm" fond={ylookProgramme} visuel={<HeroPhoto srcs={[atelierRose, fresque1]} />} breadcrumbs={<Breadcrumbs items={[{ label: "Centre de formation", href: "/education" }, { label: "Mastermind digital", href: "/mastermind-digital" }]} />} eyebrow="100 % à distance · Espace francophone" title="Mastermind digital" subtitle="Codévelopper entre jeunes dirigeants francophones : résoudre ses problématiques de jeune dirigeant par l'intelligence collective." ctas={brochureButton} />

      <main id="contenu" className="flex-1">
        <FicheFormation
          eyebrow="Le programme en un coup d'œil"
          titre="Mastermind digital"
          vedettes={[
            { title: "Durée et format", children: <><p>39 h au total, 100 % à distance : 31 h en collectif (11 sessions de 2 h 30, une session d'interconnaissance de 1 h 30 et un bilan collectif à mi-parcours de 2 h) et 8 h en individuel (diagnostic, micro-mentorat mensuel et bilan final).</p></> },
            { title: "Tarif", children: <><p>Tarif individuel selon le pays de résidence : 1 690 € pour les pays à revenu élevé, 990 € pour les pays à revenu intermédiaire et 590 € pour les pays à faible revenu. Niveau déterminé selon la classification de la Banque mondiale en vigueur à l'inscription. Devis à la demande en cas de prise en charge.</p></> },
            { title: "Accès et délai", children: <><p>Admission sur entretien et diagnostic individuel. Un délai minimum et incompressible de 14 jours est appliqué entre l'inscription et l'accès à la formation.</p></> },
          ]}
          lignes={[
            { title: "Les publics", children: <><p>Jeunes créateurs d'entreprise ayant lancé leur activité : étudiants et jeunes diplômés. Groupe limité à 10 participants, constitué par fuseau horaire ; pays, secteurs et maturités sont volontairement variés.</p></> },
            { title: "Objectifs", children: <><p>À l'issue du parcours, le participant sera capable de :</p><ul className="list-disc pl-5 space-y-1.5"><li>structurer et piloter l'avancement de son projet entrepreneurial ;</li><li>mobiliser le codéveloppement professionnel pour résoudre ses problématiques et celles de ses pairs ;</li><li>construire un réseau de jeunes entrepreneurs dans la francophonie.</li></ul></> },
            { title: "Prérequis", children: <><p>Être étudiant ou jeune diplômé, avoir lancé son activité (structure immatriculée), maîtriser le français et disposer d'un ordinateur avec caméra, micro et connexion internet stable. Admission sur entretien et diagnostic individuel.</p></> },
            { title: "Formateurs", children: <><p>Alexis JANICOT, 15 ans d'expérience dans l'écosystème entrepreneurial et ancien directeur French Tech ; Aymane ABDENNOUR, chargé de développement des usages de l'IA.</p></> },
            { title: "Résultats", children: <><p>93 % de nos clients confirment qu'ils recommandent nos solutions. 95 % de réussite constatée trois ans après la formation et l'utilisation de nos méthodes.</p></> },
            { title: "Méthodes", children: <><p>Classes virtuelles synchrones et codéveloppement professionnel : deux temps de codéveloppement par session, animation par un formateur, micro-mentorat mensuel et espace d'échange en ligne dédié.</p><p>Supports, comptes rendus et suivi des engagements partagés après chaque rencontre ; test de connexion avant la première séance et accompagnement technique et pédagogique par e-mail.</p></> },
            { title: "Évaluation", children: <><p>Diagnostic individuel initial, formalisation d'objectifs à 6 et 12 mois, suivi continu des engagements, évaluations de satisfaction après chaque session et à froid, bilan de fin de parcours et attestation de fin de formation.</p><p>Un questionnaire d'analyse du besoin et un test de positionnement en ligne permettent d'adapter la formation.</p></> },
            { title: "Handicap", children: <><p>La formation est accessible aux personnes en situation de handicap. Les aménagements sont étudiés avec le candidat au moment de l'inscription afin de favoriser son apprentissage.</p><a href="mailto:handicap@marenostrum.tech" className="inline-flex text-turquoise-texte underline underline-offset-4 font-semibold hover:opacity-80">Référent handicap : handicap@marenostrum.tech</a></> },
          ]}
        />
        <ContactFiche bouton={brochureButton} />
      </main>
      <Footer />
    </div>
  );
};

export default MastermindDigital;
