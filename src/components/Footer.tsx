import { Link } from "react-router-dom";
import { Mail, Linkedin, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import logoSurSombre from "@/assets/logo-sur-sombre.png";
import qualiopiOfficialLogo from "@/assets/qualiopi-logo-officiel.jpg";

const Footer = () => {
  return (
    <footer className="mn-zone-sombre relative overflow-hidden text-primary-foreground border-t border-primary-foreground/10 bg-ink">
      {/* Halo bas de page, comme le héros : la page se referme sur la même lumière. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 120%, hsl(var(--mn-turquoise) / 0.16), transparent 70%)" }} />
      <div className="mn-cadre relative py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16" data-r>
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <img
              src={logoSurSombre}
              alt="Mare Nostrum"
              width={400}
              height={156}
              loading="lazy"
              decoding="async"
              className="h-12 md:h-14 w-auto mb-4"
            />
            <p className="mn-body text-primary-foreground/75 max-w-sm">
              Du projet aux premiers revenus : le groupe de services pour les parcours entrepreneuriaux
            </p>
            <div className="mt-5">
              <img
                src={qualiopiOfficialLogo}
                alt="Qualiopi – processus certifié"
                width={400}
                height={214}
                loading="lazy"
                decoding="async"
                className="h-12 md:h-14 w-auto rounded-lg bg-ivory p-1"
              />
              <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/75">
                La certification qualité a été délivrée au titre de la catégorie d'action suivante : actions de formation.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Pied de page">
            <h3 className="mn-eyebrow-turquoise text-turquoise mb-5">Navigation</h3>
            <ul className="space-y-1 text-[15px]">
              <li>
                <Link to="/" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/niteo-toulouse" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Incubation
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Pôle d'expertise
                </Link>
              </li>
              <li>
                <Link to="/education" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Centre de formation
                </Link>
              </li>
              <li>
                <Link to="/club" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Club d'entrepreneurs
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/equipe" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Équipe
                </Link>
              </li>
              <li>
                <Link to="/contact" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className="mn-eyebrow-turquoise text-turquoise mb-5">Contact</h3>
            <ul className="space-y-1 text-[15px]">
              <li className="flex items-center space-x-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0" />
                <span className="text-primary-foreground/75">Dans tout l'espace francophone</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a
                  href="mailto:contact@marenostrum.tech"
                  className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors"
                >
                  contact@marenostrum.tech
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Linkedin className="h-4 w-4 text-accent shrink-0" />
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors"
                  href="https://www.linkedin.com/company/marenostrumtech"
                >
                  Mare Nostrum
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Linkedin className="h-4 w-4 text-accent shrink-0" />
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center text-primary-foreground/75 hover:text-accent transition-colors"
                  href="https://www.linkedin.com/company/mare-nostrum-education"
                >
                  Centre de formation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-16 pt-6 md:pt-8 border-t border-primary-foreground/15">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70 gap-3 md:gap-0">
            <p>© 2023-2026 Mare Nostrum SAS. Tous droits réservés. Développé par l'équipe avec 💙.</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link to="/mentions-legales" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center hover:text-accent transition-colors">
                Mentions légales
              </Link>
              <Link to="/cgu" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center hover:text-accent transition-colors">
                CGU
              </Link>
              <Link to="/confidentialite" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center hover:text-accent transition-colors">
                Politique de confidentialité
              </Link>
              <a href="/sitemap.xml" className="mn-link-u [--mn-u-bottom:0.4rem] inline-flex min-h-11 items-center hover:text-accent transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>

        {/* Signature de fin (Vercel, Linear) : le logo revient en grand, effacé. */}
        <div aria-hidden="true" className="mt-6 md:mt-8 -mb-16 md:-mb-24 h-[clamp(72px,13vw,190px)] overflow-hidden">
          <img
            src={logo}
            alt=""
            width={400}
            height={156}
            loading="lazy"
            decoding="async"
            data-r="echelle"
            className="w-full h-auto select-none brightness-0 invert opacity-[0.07]"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
