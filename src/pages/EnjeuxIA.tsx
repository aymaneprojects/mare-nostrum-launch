import { Link } from "react-router-dom";
import { Download, Mail, Clock, CalendarCheck, Wallet, Lightbulb, Users, Target, ClipboardList, GraduationCap, Hammer, BadgeCheck, Accessibility } from "lucide-react";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FichePageFormation, { Bloc, Coche, Fait } from "@/components/FichePageFormation";
import { Button } from "@/components/ui/button";
import photoDirectrice from "@/assets/team/julienne-mukabucyana.jpg";

const EnjeuxIA = () => {
  const brochureButton = <Button asChild size="lg" variant="secondary"><Link to="/contact">Demander de recevoir la fiche formation détaillée<Download aria-hidden="true" /></Link></Button>;

  return (
    <FichePageFormation
      annonce="NUMÉRIQUE / IA · Dirigeants"
      seo={
        <EnhancedSEOHead
          title="Les enjeux de l'intelligence artificielle pour les dirigeants | Mare Nostrum"
          description="Formation de 10 heures pour les dirigeants, COMEX et CODIR : comprendre ce que l'IA change pour votre organisation, peser les opportunités et les risques, et poser les bases d'une charte IA responsable."
          keywords="enjeux intelligence artificielle dirigeants, formation IA dirigeants, charte IA responsable, gouvernance IA, IA pour entreprise, formation dirigeants COMEX, CODIR IA, intelligence artificielle organisation"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Les enjeux de l'intelligence artificielle pour les dirigeants",
            description: "Formation de 10 heures pour les dirigeants, COMEX et CODIR sur les enjeux de l'intelligence artificielle pour l'organisation.",
            provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech" },
            educationalLevel: "Professional",
            timeRequired: "PT10H",
            courseMode: "blended",
            audience: { "@type": "EducationalAudience", educationalRole: "employee", audienceType: "Dirigeants, COMEX, CODIR" }
          }}
        />
      }
      title="Les enjeux de l'intelligence artificielle pour les dirigeants"
      cta={brochureButton}
      fil={[{ label: "Centre de formation", href: "/education" }, { label: "Les enjeux de l'intelligence artificielle pour les dirigeants", href: "/enjeux-ia" }]}
      faits={
        <>
          <Fait icon={Clock} title="Durée et format"><p>10 heures réparties en 1 journée de 7 h et 1 demi-journée, avec une intersession de travail entre les deux sessions. En présentiel à Toulouse ou en classe virtuelle synchrone.</p></Fait>
          <Fait icon={CalendarCheck} title="Accès et délai"><p>Un délai minimum et incompressible de 14 jours est appliqué entre l'inscription et l'accès à la formation.</p></Fait>
          <Fait icon={Wallet} title="Tarif"><p>Tarif dégressif selon le chiffre d'affaires de l'entreprise. Devis à la demande pour toute prise en charge à titre professionnel (formation, FAF, R&D). Exonération de TVA en application de l'article 261-4-4° a du CGI.</p></Fait>
        </>
      }
      intro={
        <>
          <div className="mn-eyebrow-turquoise mb-4" data-r>Pour qui</div>
          <p className="mn-chapo text-foreground/85" data-r>Dirigeants, conseils d'administration et comités d'entreprise : toute personne responsable de la stratégie ou de l'innovation de son organisation. Groupe limité à 12 participants maximum afin de garder un temps de débat collectif et des cas d'usage réels.</p>
        </>
      }
      objectifs={
        <Bloc title="Objectifs" icon={Target} vivant>
          <p>À l'issue du parcours, les participants seront capables de :</p>
          <ul className="space-y-3 pt-2"><Coche>positionner l'IA par rapport aux enjeux stratégiques et réglementaires de leur secteur ;</Coche><Coche>identifier les risques (biais, confidentialité, cybersécurité, transparence) et les maîtriser ;</Coche><Coche>constuire les premiers éléments d'une charte IA responsable pour leur organisation ;</Coche><Coche>avoir un premier état des lieux et un plan d'action opérationnel.</Coche></ul>
        </Bloc>
      }
      cartes={
        <>
          <Bloc title="Enjeux" icon={Lightbulb} className="md:col-span-2"><p>L'intelligence artificielle modifie profondément la manière de concevoir, piloter et sécuriser une entreprise. Cette formation aide à identifier, avant de payer, les risques réels (données, gouvernance, responsabilité, vie privée) et les opportunités concrètes (productivité, nouvelle expérience client, modèles économiques).</p></Bloc>
          <Bloc title="Publics concernés" icon={Users}><p>Dirigeants (président, directeur général, directeur), membres du CODIR, membres du comité d'entreprise, responsables de projets innovants, délégués à la conformité et à la protection des données.</p></Bloc>
          <Bloc title="Formateur" icon={GraduationCap}><p>Consultant-formateur spécialiste de la stratégie numérique et de l'IA en entreprise, il accompagne des dirigeants et des équipes de direction dans l'intégration de l'IA à leur modèle d'affaires. Ingénieur en informatique, il met l'IA en regard des enjeux de création de valeur, d'organisation du travail, de gouvernance des données et de conformité réglementaire (AI Act, RGPD).</p></Bloc>
        </>
      }
      duo={
        <>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><Hammer className="h-5 w-5 text-turquoise" aria-hidden="true" />Méthodes</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Alternance de cas étudiés, de travaux pratiques guidés sur des cas métier réels et de cadrage réglementaire. Chaque participant construit, pendant le parcours, sa propre charte IA responsable, qui lui est remise à la fin. Un retour individuel est prévu à la demi-journée.</p></div></article>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><BadgeCheck className="h-5 w-5 text-turquoise" aria-hidden="true" />Évaluation</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Questionnaire de positionnement en début de formation, quiz à chaud et à froid, validation de la charte IA par l'équipe pédagogique et attestation de fin de formation.</p></div></article>
        </>
      }
      handicap={
        <Bloc title="Handicap" icon={Accessibility} ><p>La formation est accessible aux personnes en situation de handicap. Les aménagements sont étudiés avec le participant lors de l'inscription afin de favoriser son apprentissage.</p><a href="mailto:handicap@marenostrum.tech" className="inline-flex">Référent handicap : handicap@marenostrum.tech</a></Bloc>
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

export default EnjeuxIA;
