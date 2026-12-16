import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import FondPhoto from "@/components/FondPhoto";
import photoFondHero from "@/assets/francophonie-scientifique.jpg";
import photoFondAppel from "@/assets/ylook-programme.jpg";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// ── Partners ──────────────────────────────────────────────────
import partnerToulouseMetropole from "@/assets/partners/toulouse-metropole.png";
import partnerAuf              from "@/assets/partners/auf-niteo.png";
import partnerAirbus           from "@/assets/partners/airbus-dev.png";
import partnerBanqueInnovation from "@/assets/partners/banque-innovation.png";
import partnerBidaya           from "@/assets/partners/bidaya.png";
import partnerCpme31           from "@/assets/partners/cpme31.png";
import partnerCreditMutuel     from "@/assets/partners/credit-mutuel.png";
import partnerEdc              from "@/assets/partners/edc.png";
import partnerEmergingBusiness from "@/assets/partners/emerging-business.png";
import partnerEntreprisesMission from "@/assets/partners/entreprises-mission.png";
import partnerImaginationsFertiles from "@/assets/partners/imaginations-fertiles.png";
import partnerMoovjee          from "@/assets/partners/moovjee.png";
import partnerReseauEntreprendre from "@/assets/partners/reseau-entreprendre.png";
import partnerRoseLab          from "@/assets/partners/rose-lab.png";
import partnerTouleco          from "@/assets/partners/touleco.png";
import partnerToulouseWay      from "@/assets/partners/toulouse-way.png";

// ── Schools ───────────────────────────────────────────────────
import schoolAuf        from "@/assets/schools/auf.png";
import schoolComue      from "@/assets/schools/comue-toulouse.png";
import school3A         from "@/assets/schools/ecole-3a.png";
import schoolEfap       from "@/assets/schools/efap.png";
import schoolEsct       from "@/assets/schools/esct.png";
import schoolIcam       from "@/assets/schools/icam.png";
import schoolIcd        from "@/assets/schools/icd.png";
import schoolIct        from "@/assets/schools/ict.png";
import schoolInpN7      from "@/assets/schools/inp-n7.png";
import schoolIpstCnam   from "@/assets/schools/ipst-cnam.png";
import schoolIscom      from "@/assets/schools/iscom.png";
import schoolIstef      from "@/assets/schools/istef.png";
import schoolNeoma      from "@/assets/schools/neoma.png";
import schoolYnov       from "@/assets/schools/ynov.png";

const PARTNERS = [
  { src: partnerToulouseMetropole, alt: "Toulouse Métropole",                    href: "https://metropole.toulouse.fr/" },
  { src: partnerAuf,               alt: "AUF · Agence Universitaire de la Francophonie", href: "https://www.auf.org/" },
  { src: partnerAirbus,            alt: "Airbus Développement",                  href: "https://www.airbus.com/" },
  { src: partnerBanqueInnovation,  alt: "Banque de l'Innovation by CA31",        href: "https://www.ca-toulouse31.fr/" },
  { src: partnerBidaya,            alt: "Bidaya · Groupe SOS",                   href: "https://www.groupe-sos.org/" },
  { src: partnerCpme31,            alt: "CPME 31 Haute-Garonne",                 href: "https://www.cpme31.fr/" },
  { src: partnerCreditMutuel,      alt: "Crédit Mutuel",                         href: "https://www.creditmutuel.fr/" },
  { src: partnerEdc,               alt: "EDC · Entrepreneurs et Dirigeants Chrétiens", href: "https://www.lesedc.org/" },
  { src: partnerEmergingBusiness,  alt: "Emerging Business Factory",             href: "https://www.emergingbusinessfactory.com/" },
  { src: partnerEntreprisesMission,alt: "Communauté des Entreprises à Mission",  href: "https://entreprisesamission.org/" },
  { src: partnerImaginationsFertiles, alt: "Imaginations Fertiles",              href: "https://www.imaginationsfertiles.fr/" },
  { src: partnerMoovjee,           alt: "Moovjee",                               href: "https://www.moovjee.fr/" },
  { src: partnerReseauEntreprendre,alt: "Réseau Entreprendre",                   href: "https://www.reseau-entreprendre.org/" },
  { src: partnerRoseLab,           alt: "Rose Lab",                              href: "https://roselab.eu/" },
  { src: partnerTouleco,           alt: "Touléco",                               href: "https://www.touleco.fr/" },
  { src: partnerToulouseWay,       alt: "Toulouse Way",                          href: "https://www.toulouseway.org/" },
];

const SCHOOLS = [
  { src: schoolAuf,      alt: "AUF · Agence Universitaire de la Francophonie",   href: "https://www.auf.org/" },
  { src: schoolComue,    alt: "Université Fédérale Toulouse Midi-Pyrénées",       href: "https://www.univ-toulouse.fr/" },
  { src: school3A,       alt: "École 3A",                                         href: "https://www.ecole3a.edu/" },
  { src: schoolEfap,     alt: "EFAP Toulouse",                                    href: "https://www.efap.com/" },
  { src: schoolEsct,     alt: "ESCT Toulouse",                                    href: "https://esct.fr/centres-de-formation/toulouse/" },
  { src: schoolIcam,     alt: "ICAM Toulouse",                                    href: "https://www.icam.fr/" },
  { src: schoolIcd,      alt: "ICD Business School",                              href: "https://www.icd-bs.com/" },
  { src: schoolIct,      alt: "Institut Catholique de Toulouse",                  href: "https://www.ict-toulouse.fr/" },
  { src: schoolInpN7,    alt: "INP-ENSEEIHT Toulouse",                            href: "https://www.enseeiht.fr/" },
  { src: schoolIpstCnam, alt: "IPST-CNAM Toulouse",                               href: "https://ipst.cnam.fr/" },
  { src: schoolIscom,    alt: "ISCOM Toulouse",                                   href: "https://www.iscom.fr/" },
  { src: schoolIstef,    alt: "ISTEF Toulouse",                                   href: "https://www.istef.fr/" },
  { src: schoolNeoma,    alt: "NEOMA Business School",                            href: "https://neoma-bs.com/" },
  { src: schoolYnov,     alt: "Ynov Campus Toulouse",                             href: "https://www.ynov.com/campus/toulouse" },
];

function LogoGrid({ items }: { items: typeof PARTNERS }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {items.map((p) => (
        <a
          key={p.alt}
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          title={p.alt}
          data-r
          className="mn-bento mn-spot group relative flex h-32 md:h-40 items-center justify-center p-4 md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
        >
          <span className="flex h-20 w-full max-w-[200px] items-center justify-center rounded-xl bg-ivory p-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
            <img loading="lazy" decoding="async" src={p.src} alt={p.alt} className="max-h-12 max-w-full object-contain" />
          </span>
          <ArrowUpRight aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 text-turquoise opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
        </a>
      ))}
    </div>
  );
}

const Partenaires = () => (
  <div className="min-h-dvh flex flex-col bg-background">
    <EnhancedSEOHead
      title="Nos partenaires | Mare Nostrum"
      description="Les partenaires institutionnels, financiers et académiques qui accompagnent Mare Nostrum dans sa mission d'entrepreneuriat francophone."
      keywords="partenaires mare nostrum, toulouse métropole, AUF, airbus développement, écoles partenaires, entrepreneuriat toulouse"
    />
    <Header />
    <main id="contenu" className="flex-1">

    <PageHero
      eyebrow="Écosystème Mare Nostrum"
      title="Nos partenaires"
      fond={photoFondHero}
      subtitle="Des institutions, des entreprises et des établissements d'enseignement engagés à nos côtés pour faire grandir l'entrepreneuriat dans la francophonie."
    />

    <section className="mn-section !py-16 md:!py-32">
      <div className="mn-cadre">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14 mb-10 md:mb-14">
          <div className="lg:col-span-6">
            <h2 className="mn-titre-section" data-r>Institutions & acteurs économiques</h2>
          </div>
          <p className="mn-chapo lg:col-span-6 lg:self-end" data-r>
            Collectivités, réseaux d'entrepreneurs, médias et organismes financiers qui soutiennent notre démarche.
          </p>
        </div>
        <LogoGrid items={PARTNERS} />
      </div>
    </section>

    <section className="mn-section !py-16 md:!py-32" style={{ background: "radial-gradient(ellipse 60% 40% at 80% 0%, hsl(var(--mn-turquoise) / 0.08), transparent 70%)" }}>
      <div className="mn-cadre">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14 mb-10 md:mb-14">
          <div className="lg:col-span-6">
            <h2 className="mn-titre-section" data-r>Écoles & universités</h2>
          </div>
          <p className="mn-chapo lg:col-span-6 lg:self-end" data-r>
            Les établissements d'enseignement supérieur qui nous font confiance pour former la prochaine génération d'entrepreneurs.
          </p>
        </div>
        <LogoGrid items={SCHOOLS} />
      </div>
    </section>

    <section className="mn-section !py-16 md:!py-32 relative overflow-hidden">
      <FondPhoto src={photoFondAppel} cote="droite" />
      <div className="mn-fond-heros" aria-hidden="true"><span className="mn-faisceau" style={{ left: "25%" }} /></div>
      <div className="mn-cadre relative z-10">
        <div className="max-w-3xl">
          <h2 className="mn-titre-section mb-6" data-r>Vous souhaitez devenir partenaire ?</h2>
          <p className="mn-chapo mb-10" data-r>
            Parlons de votre structure et de la façon dont nous pouvons construire ensemble un impact durable sur l'entrepreneuriat francophone.
          </p>
          <div data-r>
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Nous contacter →</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    </main>
    <Footer />
  </div>
);

export default Partenaires;
