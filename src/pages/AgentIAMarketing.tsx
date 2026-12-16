import { Link } from "react-router-dom";
import { Download, Mail, Clock, CalendarCheck, Wallet, Users, Target, ClipboardList, GraduationCap, Hammer, BadgeCheck, Accessibility } from "lucide-react";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FichePageFormation, { Bloc, Coche, Fait } from "@/components/FichePageFormation";
import { Button } from "@/components/ui/button";
import photoFormateur from "@/assets/team/aymane-abdennour.png";
import photoDirectrice from "@/assets/team/julienne-mukabucyana.jpg";

const AgentIAMarketing = () => {
  const brochureButton = <Button asChild size="lg" variant="secondary"><Link to="/contact">Demander de recevoir la fiche formation détaillée<Download aria-hidden="true" /></Link></Button>;

  return (
    <FichePageFormation
      seo={
        <EnhancedSEOHead
          title="Formation agent IA marketing, à distance | Mare Nostrum"
          description="Formation de 44 heures à distance pour concevoir, construire et déployer un agent IA marketing appliqué à son propre cas."
          keywords="formation agent IA marketing toulouse, formation agent IA marketing, IA générative, automatisation marketing, n8n, prompt engineering, formation IA à distance"
          structuredData={{ "@context": "https://schema.org", "@type": "Course", name: "Concevoir son agent IA marketing", description: "Formation pour concevoir, construire et déployer son propre agent IA marketing.", provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech", address: { "@type": "PostalAddress", addressLocality: "Toulouse", addressCountry: "FR" } }, timeRequired: "PT44H", courseMode: "online" }}
        />
      }
      title="Concevoir son agent IA marketing"
      subtitle="De l'IA générative à l'automatisation de ses campagnes : repartez avec un agent fonctionnel, appliqué à votre cas."
      cta={brochureButton}
      fil={[{ label: "Centre de formation", href: "/education" }, { label: "Concevoir son agent IA marketing", href: "/agent-ia-marketing" }]}
      faits={
        <>
          <Fait icon={Clock} title="Durée et format"><p>44 heures en distanciel synchrone, réparties en deux modules de trois jours : module 1 de 21 h, module 2 de 21 h, mentorat individuel en intersession d'1 h et bilan individuel de fin de parcours d'1 h.</p></Fait>
          <Fait icon={CalendarCheck} title="Accès et délai"><p>Un questionnaire analyse l'adéquation du besoin et un test de positionnement permet d'adapter la formation. Un délai minimum et incompressible de 14 jours est appliqué entre l'inscription et l'accès à la formation.</p></Fait>
          <Fait icon={Wallet} title="Tarif"><p>2 400 € HT par participant. Exonération de TVA (art. 261-4-4° a du CGI). En cas de prise en charge ou pour une session intra-entreprise : devis à la demande.</p></Fait>
        </>
      }
      intro={
        <>
          <div className="mn-eyebrow-turquoise mb-4" data-r>Le programme en un coup d'œil</div>
          <h2 className="mn-titre-section text-foreground" data-r>Concevoir son agent IA marketing</h2>
        </>
      }
      objectifs={
        <Bloc title="Objectifs" icon={Target} vivant>
          <p>À l'issue de la formation, le participant sera capable de :</p>
          <ul className="space-y-3 pt-2"><Coche>identifier les tâches marketing à confier à l'IA ou à un agent, et en évaluer l'intérêt, le coût et les risques ;</Coche><Coche>maîtriser le prompt engineering avancé appliqué au marketing ;</Coche><Coche>construire un assistant marketing personnalisé à partir de sa charte, son ton, ses personas et ses offres ;</Coche><Coche>concevoir des workflows marketing automatisés, connectés à ses outils ;</Coche><Coche>développer un agent IA capable de mener une mission de bout en bout, sous validation humaine ;</Coche><Coche>tester, sécuriser et piloter son agent dans le respect du RGPD, de l'AI Act et de la propriété intellectuelle.</Coche></ul>
        </Bloc>
      }
      cartes={
        <>
          <Bloc title="Les publics" icon={Users}><p>Professionnels du marketing et de la communication, chefs de projet, dirigeants de TPE-PME qui pilotent eux-mêmes leur marketing. Groupe de 10 participants maximum, pour un accompagnement individualisé.</p></Bloc>
          <Bloc title="Prérequis" icon={ClipboardList}><p>Connaître les notions de base du marketing et utiliser régulièrement un assistant d'IA générative, ou avoir suivi la formation « Initiation à l'IA ». Aucune compétence en programmation n'est requise.</p><p>Disposer d'un ordinateur, d'un abonnement Claude Pro, ChatGPT Plus ou équivalent, d'une connexion stable, d'une webcam et d'un micro. Les prérequis sont vérifiés par le test de positionnement.</p></Bloc>
          <Bloc title="Formateur" icon={GraduationCap} className="md:col-span-2"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><img src={photoFormateur} alt="" loading="lazy" decoding="async" className="h-24 w-24 flex-none rounded-2xl object-cover object-top ring-1 ring-border" /><p>Aymane ABDENNOUR - chargé de développement de l'IA, diplômé d'Économie appliquée à Toulouse School of Economics, certifié IBM Data Science Professional et ambassadeur officiel n8n pour Toulouse.</p></div></Bloc>
        </>
      }
      duo={
        <>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><Hammer className="h-5 w-5 text-turquoise" aria-hidden="true" />Méthodes</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Une pédagogie « learn by building » : chaque participant construit son agent IA marketing sur un cas réel, du cahier des charges à la mise en service.</p><p>Apports courts, démonstrations, ateliers individuels et en sous-groupes, projet fil rouge, livrables intermédiaires et accompagnement personnalisé. Une bibliothèque de prompts marketing, des modèles de workflows n8n, un gabarit de cahier des charges et une grille d'évaluation qualité sont remis aux participants.</p><p>La formation se déroule en classe virtuelle synchrone. Supports partagés après chaque module, guide d'ouverture des comptes et accompagnement technique et pédagogique par e-mail.</p></div></article>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><BadgeCheck className="h-5 w-5 text-turquoise" aria-hidden="true" />Évaluation</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Test de positionnement en amont, évaluation continue à travers les ateliers et livrables de chaque module, puis mise en situation professionnelle finale : démonstration de l'agent IA marketing réalisé, évaluée avec une grille issue des objectifs.</p><p>Évaluations de satisfaction à la fin de chaque module et à froid, trois mois après la formation. Une attestation de fin de formation est remise.</p></div></article>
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

export default AgentIAMarketing;
