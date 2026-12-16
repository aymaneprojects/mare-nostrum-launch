import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import photoFondHero from "@/assets/fresque-1.jpg";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import StructuredData from "@/components/StructuredData";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  team, getPortrait, fullName, initials, cardUrl, vcardPath,
  SITE_URL, TEAM_VCARD_PATH, TEAM_QR_PATH,
} from "@/data/team";

const Equipe = () => {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Équipe Mare Nostrum",
    itemListElement: team.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        name: fullName(m),
        jobTitle: m.titre,
        url: cardUrl(m),
        worksFor: { "@type": "Organization", name: "Mare Nostrum", url: SITE_URL },
      },
    })),
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <EnhancedSEOHead
        title="L'équipe Mare Nostrum - Contacts et fiches"
        description="Les visages de Mare Nostrum à Toulouse, Paris et Casablanca. Ouvrez une fiche, ajoutez le contact à votre téléphone en un geste."
        keywords="équipe Mare Nostrum, contacts, Alexis Janicot, Aymane Abdennour, carte de visite digitale"
      />
      <StructuredData data={listSchema} />
      <Header />

      <main id="contenu" className="flex-1">
        <PageHero
          eyebrow="Les visages de Mare Nostrum"
          title="Notre équipe"
          fond={photoFondHero}
          subtitle="Une fiche par personne, un contact enregistré en un geste - sur iPhone comme sur Android."
          size="sm"
          ctas={
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <a href={TEAM_VCARD_PATH}>
                <Users className="mr-2 h-5 w-5" />
                Enregistrer toute l'équipe
              </a>
            </Button>
          }
        />

        <section className="mn-section-serree">
          <div className="mn-cadre">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {team.map((m) => {
                const name = fullName(m);
                const portrait = getPortrait(m.photo);
                return (
                  <article key={m.slug} data-r className="mn-bento mn-spot group relative p-6 md:p-7 flex flex-col">
                    <Link to={`/equipe/${m.slug}`} className="flex items-center gap-5 flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">
                      <Avatar className="w-20 h-20 md:w-24 md:h-24 shrink-0 ring-1 ring-foreground/15 transition-all duration-300 group-hover:ring-turquoise group-hover:scale-105">
                        {portrait && <AvatarImage src={portrait} alt={name} className="object-cover" />}
                        <AvatarFallback className="text-xl bg-primary text-primary-foreground">{initials(m)}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h2 className="mn-titre-carte !text-xl text-foreground break-words">{name}</h2>
                        <p className="text-sm text-muted-foreground mt-1">{m.titre}</p>
                        <p className="inline-flex items-center gap-1 text-xs text-turquoise mt-2">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {m.bureau}
                        </p>
                      </div>
                    </Link>
                    <div className="grid grid-cols-1 min-[440px]:grid-cols-2 gap-2 mt-6 [&_a]:whitespace-nowrap">
                      <Button asChild variant="verre" size="default">
                        <Link to={`/equipe/${m.slug}`} tabIndex={-1}>
                          Voir la fiche
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Link>
                      </Button>
                      <Button asChild size="default">
                        <a href={vcardPath(m)} aria-label={`Ajouter ${name} à mes contacts`}>
                          <Download className="mr-1.5 h-3.5 w-3.5" />
                          Ajouter
                        </a>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mn-section-serree">
          <div className="mn-cadre">
            <div className="mn-panneau mn-bord-vivant grid items-center gap-8 p-8 md:grid-cols-[auto_1fr] md:gap-12 md:p-12" data-r>
              <div className="mx-auto rounded-2xl bg-ivory p-4">
                <img src={TEAM_QR_PATH} alt="QR code vers la page équipe de Mare Nostrum" width={180} height={180} className="rounded-sm" />
              </div>
              <div>
                <div className="mn-eyebrow mb-4">QR code de l'équipe</div>
                <p className="mn-chapo">
                  À afficher sur un stand ou un support : un scan ouvre cette page, et chaque contact s'ajoute en un geste.
                </p>
                <Button asChild variant="verre" className="mt-6 w-full sm:w-auto">
                  <a href="/qr/equipe.svg" download="qr-equipe-marenostrum.svg">SVG pour impression</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Equipe;
