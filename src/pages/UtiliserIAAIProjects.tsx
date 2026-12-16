import { Link } from "react-router-dom";
import { Download, Mail, Clock, CalendarCheck, Wallet, Users, Target, ClipboardList, GraduationCap, Hammer, BadgeCheck, Accessibility } from "lucide-react";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import FichePageFormation, { Bloc, Coche, Fait } from "@/components/FichePageFormation";
import { Button } from "@/components/ui/button";
import photoFormateur from "@/assets/team/aymane-abdennour.png";
import photoDirectrice from "@/assets/team/julienne-mukabucyana.jpg";

const UtiliserIAAIProjects = () => {
  const brochureButton = <Button asChild size="lg" variant="secondary"><Link to="/contact">Accéder à la fiche détaillée<Download aria-hidden="true" /></Link></Button>;

  return (
    <FichePageFormation
      seo={
        <EnhancedSEOHead
          title="Utiliser l'IA dans la conduite de projets | Mare Nostrum"
          description="Formation en situation de travail de 35 heures pour les chefs de projet. Intégrer l'IA dans vos projets réels : produire vos livrables, les vérifier et capitaliser vos usages, de façon fiable et responsable. Format AFEST sur 3 à 5 semaines."
          keywords="formation chef de projet IA, formation utilisié l IA dans les projets, formation AFEST, formation en situation de travail, IA pour chefs de projet, formation projets réels, utiliser l IA dans les projets, chef de projet IA, formation 35 heures AFEST"
          structuredData={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Utiliser l'IA dans la conduite de projets",
            description: "Formation en situation de travail de 35 heures pour les chefs de projet. Intégrer l'IA dans vos projets réels de façon fiable et responsable.",
            provider: { "@type": "Organization", name: "Mare Nostrum", url: "https://www.marenostrum.tech" },
            timeRequired: "PT35H",
            courseMode: "blended",
            audience: { "@type": "EducationalAudience", educationalRole: "employee", audienceType: "Chefs de projet" }
          }}
        />
      }
      title="Utiliser l'IA dans la conduite de projets"
      subtitle="Une formation en situation de travail pour intégrer l'IA dans vos projets réels : produire vos livrables, les vérifier et capitaliser vos usages, de façon fiable et responsable."
      cta={brochureButton}
      fil={[{ label: "Centre de formation", href: "/education" }, { label: "Utiliser l'IA dans la conduite de projets", href: "/utiliser-ia-conduite-projets" }]}
      faits={
        <>
          <Fait icon={Clock} title="Durée et format"><p>35 heures, sur 3 à 5 semaines, en situation de travail (AFEST). Le participant travaille sur son propre projet réel, avec ses outils d'IA, et apporte les livrables produits en situation.</p></Fait>
          <Fait icon={CalendarCheck} title="Accès et délai"><p>Un délai minimum et incompressible de 30 jours est appliqué entre l'inscription et le lancement de la formation, permettant de s'assurer que le projet réel est stable et prêt pour l'intégration de l'IA.</p></Fait>
          <Fait icon={Wallet} title="Tarif"><p>2 800 € HT la formation par participant, prise en charge possible via la formation professionnelle ou un contrat de professionnalisation. Devis sur mesure selon le montant global et le nombre de participants.</p></Fait>
        </>
      }
      intro={
        <>
          <div className="mn-eyebrow-turquoise mb-4" data-r>Le programme en un coup d'œil</div>
          <h2 className="mn-titre-section text-foreground" data-r>Utiliser l'IA dans la conduite de projets</h2>
        </>
      }
      objectifs={
        <Bloc title="Objectifs" icon={Target} vivant>
          <p>À l'issue du parcours, le participant sera capable de :</p>
          <ul className="space-y-3 pt-2"><Coche>identifier les opportunités d'IA pour la conduite de ses projets ;</Coche><Coche>générer et valider des livrables produits avec l'IA (notes de synthèse, plans, mises à jour, comptes-rendus, supports) ;</Coche><Coche>vérifier la fiabilité des productions générées (hallucinations, données, normes, RGPD) ;</Coche><Coche>capitaliser ses usages dans une démarche éthique et sécurisée ;</Coche><Coche>intégrer l'IA dans sa méthode de projet et ses outils professionnels.</Coche></ul>
        </Bloc>
      }
      cartes={
        <>
          <Bloc title="Publics" icon={Users}><p>Chefs de projet, animateurs de projet, chefs de file, coordinatrices de projet, chefs de ressources. Public individuel, accessible à tous les niveaux d'expérience.</p></Bloc>
          <Bloc title="Prérequis" icon={ClipboardList}><p>Aucun niveau technique requis. Possibilité de s'appuyer sur l'outil d'IA qui sera utilisé en formation.</p></Bloc>
          <Bloc title="Formateur" icon={GraduationCap} className="md:col-span-2"><div className="flex flex-col gap-5 sm:flex-row sm:items-center"><img src={photoFormateur} alt="" loading="lazy" decoding="async" className="h-24 w-24 flex-none rounded-2xl object-cover object-top ring-1 ring-border" /><p>Aymane ABDENNOUR, consultant-formateur spécialiste de la stratégie numérique et de l'IA en entreprise, accompagne des dirigeants et des équipes de direction dans l'intégration de l'IA à leur modèle d'affaires. Ingénieur en informatique, il met l'IA en regard des enjeux de création de valeur, d'organisation du travail, de gouvernance des données et de conformité réglementaire (AI Act, RGPD).</p></div></Bloc>
        </>
      }
      duo={
        <>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><Hammer className="h-5 w-5 text-turquoise" aria-hidden="true" />Méthodes</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Pédagogie en situation de travail : le consultant-formateur accompagne le participant dans la conduite de son projet réel, en utilisant des outils d'IA spécifiques à son activité. Chaque session est dédiée à la réalisation d'un livrable, à sa vérification et à sa validation.</p><p>Le participant conserve l'intégralité de ses productions et son protocole d'usage pour poursuivre l'utilisation de l'IA dans ses projets.</p></div></article>
          <article className="p-6 md:p-10" data-r><h2 className="mn-titre-carte mb-5 flex items-center gap-3 text-foreground"><BadgeCheck className="h-5 w-5 text-turquoise" aria-hidden="true" />Évaluation</h2><div className="space-y-4 leading-relaxed text-muted-foreground"><p>Évaluation basée sur le projet réel : livrables produits, vérification de la fiabilité et de la conformité, rapport d'usages et recommandations, attestation de fin de formation.</p></div></article>
        </>
      }
      preuve={
        <section className="mn-section-serree">
          <div className="mn-cadre"><div className="mn-panneau relative overflow-hidden p-8 md:p-12" data-r="echelle"><div className="mn-fond-heros" aria-hidden="true" /><div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center md:gap-12"><h2 className="mn-chiffre">Résultats</h2><p className="mn-chapo text-foreground/85">93 % de nos clients confirment qu'ils recommandent nos solutions. 95 % de réussite constatée trois ans après la formation et l'utilisation de nos méthodes.</p></div></div></div>
        </section>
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

export default UtiliserIAAIProjects;
