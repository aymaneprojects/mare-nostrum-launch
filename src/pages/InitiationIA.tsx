import { Link } from "react-router-dom";
import { Download, Mail, Clock, CalendarCheck, Wallet, Users, Target, ClipboardList, GraduationCap, Hammer, BadgeCheck, Accessibility } from "lucide-react";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FichePageFormation, { Bloc, Coche, Fait } from "@/components/FichePageFormation";
import { Button } from "@/components/ui/button";
import photoFormateur from "@/assets/team/aymane-abdennour.png";
import photoDirectrice from "@/assets/team/julienne-mukabucyana.jpg";

const InitiationIA = () => {
  const brochureButton = <Button asChild size="lg" variant="secondary"><Link to="/contact">Demander de recevoir la fiche formation détaillée<Download aria-hidden="true" /></Link></Button>;

  return (
    <FichePageFormation
      seo={
        <EnhancedSEOHead
          title="Formation initiation IA, Toulouse et distance | Mare Nostrum"
          description="Formation de 7 heures à distance pour comprendre, utiliser et apprivoiser l'intelligence artificielle générative de façon utile et responsable."
          keywords="formation IA toulouse, formation intelligence artificielle toulouse, formation initiation IA, intelligence artificielle générative, ChatGPT, usage responsable IA, formation IA à distance"
          structuredData={{ "@context": "https://schema.org", "@type": "Course", name: "Initiation à l'intelligence artificielle", description: "Une journée d'initiation à l'intelligence artificielle générative, à distance.", provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech", address: { "@type": "PostalAddress", addressLocality: "Toulouse", addressCountry: "FR" } }, timeRequired: "PT7H", courseMode: "online" }}
        />
      }
      title="Initiation à l'intelligence artificielle"
      subtitle="Comprendre et apprivoiser l'intelligence artificielle : une journée d'initiation pour démarrer sereinement."
      cta={brochureButton}
      fil={[{ label: "Centre de formation", href: "/education" }, { label: "Initiation à l'intelligence artificielle", href: "/initiation-ia" }]}
      faits={
        <>
          <Fait icon={Clock} title="Durée et format"><p>7 heures en une journée, à distance en classe virtuelle synchrone : le matin, comprendre l'IA et découvrir les outils ; l'après-midi, bien utiliser l'IA de façon responsable et construire son plan de premiers pas. Formation disponible en intra ou inter-entreprises.</p></Fait>
          <Fait icon={CalendarCheck} title="Accès et délai"><p>Un délai minimum et incompressible de 14 jours est appliqué entre l'inscription et l'accès à la formation.</p></Fait>
          <Fait icon={Wallet} title="Tarif"><p>420 € HT par participant. Exonération de TVA (art. 261-4-4° a du CGI). En cas de prise en charge au titre de la formation professionnelle ou pour une session intra-entreprise : devis à la demande.</p></Fait>
        </>
      }
      intro={
        <>
          <div className="mn-eyebrow-turquoise mb-4" data-r>Le programme en un coup d'œil</div>
          <h2 className="mn-titre-section text-foreground" data-r>Initiation à l'intelligence artificielle</h2>
        </>
      }
      objectifs={
        <Bloc title="Objectifs" icon={Target} vivant>
          <p>À l'issue du parcours, le participant sera capable de :</p>
          <ul className="space-y-3 pt-2"><Coche>expliquer ce qu'est l'intelligence artificielle et le fonctionnement d'un modèle de langage ;</Coche><Coche>identifier les bénéfices, limites et risques de l'IA ;</Coche><Coche>utiliser un assistant conversationnel pour des tâches professionnelles simples ;</Coche><Coche>rédiger et améliorer une consigne claire et structurée ;</Coche><Coche>appliquer les règles de vérification, confidentialité, RGPD et AI Act ;</Coche><Coche>repérer des cas d'usage pertinents dans son activité.</Coche></ul>
        </Bloc>
      }
      cartes={
        <>
          <Bloc title="Les publics" icon={Users}><p>Salariés, dirigeants, entrepreneurs, agents publics, demandeurs d'emploi et toute personne souhaitant comprendre l'IA avant de l'utiliser. Formation particulièrement adaptée aux personnes qui ont peu ou pas utilisé d'outil d'IA. Groupe de 12 participants maximum.</p></Bloc>
          <Bloc title="Prérequis" icon={ClipboardList}><p>Aucun diplôme ni compétence technique requis. Savoir utiliser un ordinateur et naviguer sur internet. Disposer d'un ordinateur avec webcam, micro et connexion stable.</p></Bloc>
          <Bloc title="Formateur" icon={GraduationCap} className="md:col-span-2"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><img src={photoFormateur} alt="" loading="lazy" decoding="async" className="h-24 w-24 flex-none rounded-2xl object-cover object-top ring-1 ring-border" /><p>Aymane ABDENNOUR - chargé de développement de l'IA, diplômé d'Économie appliquée à Toulouse School of Economics, certifié IBM Data Science Professional et ambassadeur officiel n8n pour Toulouse.</p></div></Bloc>
        </>
      }
      duo={
        <>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><Hammer className="h-5 w-5 text-turquoise" aria-hidden="true" />Méthodes</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Pédagogie active et rassurante : apports courts sans jargon, démonstrations en direct, exercices pratiques, échanges en sous-groupes et remise d'un guide pratique avec prompts, règles d'usage responsable et sélection d'outils gratuits.</p><p>Supports et ressources numériques sont disponibles après la formation. Test de connexion proposé avant la session ; assistance technique et pédagogique par e-mail.</p></div></article>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><BadgeCheck className="h-5 w-5 text-turquoise" aria-hidden="true" />Évaluation</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Questionnaire de positionnement, exercices pratiques pendant la journée, quiz d'évaluation des acquis, plan de premiers pas formalisé, évaluation de satisfaction à chaud et à froid, puis attestation de fin de formation.</p><p>Un questionnaire d'analyse du besoin et un test de positionnement en ligne permettent d'adapter la formation.</p></div></article>
        </>
      }
      preuve={
        <section className="mn-section-serree">
          <div className="mn-cadre"><div className="mn-panneau relative overflow-hidden p-8 md:p-12" data-r="echelle"><div className="mn-fond-heros" aria-hidden="true" /><div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center md:gap-12"><h2 className="mn-chiffre">Résultats</h2><p className="mn-chapo text-foreground/85">93 % de nos clients confirment qu'ils recommandent nos solutions. 95 % de réussite constatée trois ans après la formation et l'utilisation de nos méthodes.</p></div></div></div>
        </section>
      }
      handicap={
        <Bloc title="Handicap" icon={Accessibility} ><p>La formation est accessible aux personnes en situation de handicap. Les aménagements sont étudiés avec le candidat lors de l'inscription afin de favoriser son apprentissage.</p><a href="mailto:handicap@marenostrum.tech" className="inline-flex">Référent handicap : handicap@marenostrum.tech</a></Bloc>
      }
      contact={
        <>
          <div className="mn-eyebrow-light mb-6" data-r>Contact</div>
          <h2 className="mn-titre-section mx-auto mb-8 max-w-3xl break-words text-foreground" data-r>Demander la fiche formation détaillée</h2>
          <div className="mx-auto mb-8 flex items-center justify-center gap-4" data-r><img src={photoDirectrice} alt="" loading="lazy" decoding="async" className="h-14 w-14 rounded-full object-cover object-top ring-1 ring-border" /><p className="mn-chapo !mx-0 text-left">Julienne MUKABUCYANA, directrice du centre de formation</p></div>
          <p className="mb-10" data-r><a href="mailto:education@marenostrum.tech" className="inline-flex items-center gap-2 font-semibold text-turquoise underline underline-offset-4 hover:opacity-80"><Mail className="h-5 w-5" aria-hidden="true" />education@marenostrum.tech · réponse sous 48 h</a></p>
          <div data-r>{brochureButton}</div>
        </>
      }
    />
  );
};

export default InitiationIA;
