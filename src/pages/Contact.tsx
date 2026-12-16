import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Calendar, Send, Loader2, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import photoFondHero from "@/assets/formation-workshop.jpg";
import { useToast } from "@/hooks/use-toast";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import { EVT, track } from "@/lib/analytics";
import { useAntiRobot } from "@/hooks/useAntiRobot";
/** Les cinq pôles de Mare Nostrum. L'ordre est celui du discours de l'entreprise. */
const POLES = [
  { cle: "expertise", libelle: "Expertise",           detail: "Accompagnement sur mesure" },
  { cle: "agent_ia",  libelle: "Agent IA",            detail: "Agents d'intelligence artificielle" },
  { cle: "club",      libelle: "Club",                detail: "La communauté d'entrepreneurs" },
  { cle: "formation", libelle: "Centre de formation", detail: "Organisme certifié Qualiopi" },
  { cle: "niteo",     libelle: "Niteo",               detail: "L'incubateur" },
  { cle: "partenariats", libelle: "Partenariats et autres demandes", detail: "Un projet commun, une autre question" },
];

const Contact = () => {
  const {
    toast
  } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    type: "",
    message: "",
    website: "", // honeypot - doit rester vide
  });
  // Pôles Mare Nostrum qui intéressent la personne. Au moins un est exigé :
  // c'est lui qui décide à qui part la prise de contact.
  const [poles, setPoles] = useState<string[]>([]);
  const basculerPole = (cle: string) =>
    setPoles(p => (p.includes(cle) ? p.filter(x => x !== cle) : [...p, cle]));
  // Signature de la dernière ligne déjà enregistrée : un nouvel essai après échec
  // de l'envoi ne réinsère pas le même message en base.
  const dejaInsere = useRef<string | null>(null);
  const premierPole = useRef<HTMLInputElement | null>(null);
  const [essaye, setEssaye] = useState(false);
  const polesManquants = essaye && poles.length === 0;
  const antiRobot = useAntiRobot();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (antiRobot.estRobot()) return;
    if (isSubmitting) return;
    if (poles.length === 0) {
      setEssaye(true);
      premierPole.current?.focus();
      return;
    }
    setIsSubmitting(true);
    try {
      const {
        supabase
      } = await import("@/integrations/supabase/client");

      // Le champ « website » est un piège anti-spam : il n'existe PAS en base.
      // L'envoyer tel quel faisait échouer tout enregistrement (PGRST204) et
      // cassait le formulaire pour tout le monde. On le retire ici, et on le
      // laisse aux fonctions serveur, qui s'en servent pour filtrer.
      const { website: piege, ...champs } = formData;
      const donnees = {
        ...champs,
        message: `${champs.message}\n\n[Pôles : ${poles.join(", ")}]`,
      };

      // Robot : on fait comme si tout s'était bien passé, sans rien enregistrer.
      if (piege) {
        setIsSuccess(true);
        return;
      }

      // Save to database
      const signature = JSON.stringify(donnees);
      const {
        error: dbError
      } = dejaInsere.current === signature ? { error: null } : await supabase.from('contact_submissions').insert([donnees]);
      if (!dbError) dejaInsere.current = signature;
      if (dbError) {
        console.error("Error saving to database:", dbError);
        toast({
          title: "Erreur",
          description: "Une erreur est survenue lors de la sauvegarde. Veuillez réessayer.",
          variant: "destructive"
        });
        return;
      }

      // Prise de contact : un seul message, routé vers le responsable du pôle
      // choisi, avec la personne en copie cachée. Remplace l'ancien couple
      // « e-mail de confirmation » + « notification à l'équipe ».
      const { error } = await supabase.functions.invoke("prise-de-contact", {
        body: { ...donnees, poles },
      });
      if (error) {
        console.error("prise-de-contact:", error);
        toast({
          title: "Erreur",
          description: "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
          variant: "destructive"
        });
        return;
      }

      // Rapporte le contact aux automatisations existantes (n8n).
      try {
        await supabase.functions.invoke('webhook-proxy', {
          body: { type: 'contact', data: { ...donnees, poles } }
        });
      } catch (webhookError) {
        console.error("Webhook error:", webhookError);
      }

      track(EVT.generateLead, { form: "contact" });
      dejaInsere.current = null;
      setIsSuccess(true);
      toast({
        title: "Message envoyé !",
        description: "Un email de confirmation vous a été envoyé. Nous vous répondrons sous 48h maximum."
      });

      // Reset form
      setPoles([]);
      setFormData({
        name: "",
        email: "",
        phone: "",
        country: "",
        type: "",
        message: "",
        website: "",
      });
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead 
        title="Contact Mare Nostrum : Toulouse, Paris, Casablanca" 
        description="Contactez Mare Nostrum pour votre projet entrepreneurial. Bureaux Toulouse, Paris, Casablanca. Rendez-vous gratuit. Réponse sous 48h maximum."
        keywords="contact mare nostrum, rendez-vous expertise, toulouse, paris, casablanca, accompagnement entrepreneuriat, expertise professionnelle"
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* Hero Section */}
      <PageHero
        eyebrow="Parlons de votre projet"
        title="Contactez-nous"
        fond={photoFondHero}
        subtitle="Construisons ensemble votre projet entrepreneurial"
        size="sm"
      />

      {/* Contact Section */}
      <section className="mn-section-serree">
        <div className="mn-cadre">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Contact Info */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <h2 className="mb-4 text-sm font-medium text-muted-foreground" data-r>Nous contacter</h2>
              <p className="mn-chapo mb-8" data-r>
                Que vous soyez une école, une université, un entrepreneur ou un dirigeant d'entreprise à impact, 
                nous sommes là pour vous accompagner.
              </p>

              <div className="space-y-4 mb-6 md:mb-8">
                {/* Bureau de Toulouse */}
                <div className="mn-bento mn-spot p-5 md:p-6" data-r>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm md:text-base">
                    <MapPin className="h-5 w-5 text-turquoise" />
                    Bureau de Toulouse (France)
                  </h3>
                  <div className="space-y-2">
                    <a href="mailto:contact@marenostrum.tech" className="flex min-h-11 items-center gap-2 text-muted-foreground hover:text-turquoise transition-colors text-sm md:text-base">
                      <Mail className="h-4 w-4 flex-shrink-0" />
                      <span className="break-all">contact@marenostrum.tech</span>
                    </a>
                    <a href="tel:+33617358167" className="flex min-h-11 items-center gap-2 text-muted-foreground hover:text-turquoise transition-colors text-sm md:text-base">
                      <Phone className="h-4 w-4 flex-shrink-0" />
                      +33 6 17 35 81 67
                    </a>
                  </div>
                </div>

                {/* Bureau de Casablanca */}
                <div className="mn-bento mn-spot p-5 md:p-6" data-r>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-sm md:text-base">
                    <MapPin className="h-5 w-5 text-turquoise" />
                    Bureau de Casablanca (Maroc)
                  </h3>
                  <div className="space-y-2">
                    <a href="mailto:maroc@marenostrum.tech" className="flex min-h-11 items-center gap-2 text-muted-foreground hover:text-turquoise transition-colors text-sm md:text-base">
                      <Mail className="h-4 w-4 flex-shrink-0" />
                      <span className="break-all">maroc@marenostrum.tech</span>
                    </a>
                  </div>
                </div>

                {/* Bureau de Tunis */}
                

                <div className="mn-bento mn-spot flex items-start gap-4 p-5 md:p-6" data-r>
                  <div className="bg-turquoise/15 text-turquoise w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-5 w-5 md:h-6 md:w-6 text-turquoise" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">Prendre rendez-vous</h3>
                    <p className="text-muted-foreground mb-3 text-xs md:text-sm">Réservez un créneau directement avec notre équipe</p>
                    <div className="flex flex-col gap-2">
                      <Button asChild variant="verre" className="w-full">
                        <a href="https://meet.marenostrum.tech/rdv-equipe" target="_blank" rel="noopener noreferrer">
                          <Calendar className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                          Prendre rendez-vous
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mn-panneau p-5 md:p-6" data-r>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-turquoise animate-pulse motion-reduce:animate-none" />
                  <h3 className="font-semibold text-foreground text-sm md:text-base">Réponse garantie sous 48h</h3>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Nous nous engageons à répondre à toutes vos demandes dans un délai maximum de 48 heures ouvrées.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 mn-panneau mn-bord-vivant p-6 md:p-10 self-start" data-r>
              {!isSuccess && (
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="mn-titre-carte text-foreground">Décrivez votre projet</h3>
                  <p className="text-sm text-muted-foreground mt-1">Réponse garantie sous 48h ouvrées</p>
                </div>
              )}
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-turquoise/15 mb-6">
                    <CheckCircle2 className="w-10 h-10 text-turquoise" />
                  </div>
                  <h2 className="mn-titre-section mb-4 text-foreground">Merci !</h2>
                  <p className="text-lg text-muted-foreground mb-2">
                    Votre message a bien été envoyé.
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Nous vous répondrons sous 48h maximum. Un email de confirmation vous a été envoyé.
                  </p>
                  <Button onClick={() => setIsSuccess(false)}>
                    Envoyer un autre message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {antiRobot.champPiege}
                {/* Honeypot anti-bot - ne pas modifier */}
                <div style={{ position: "fixed", left: "-9999px", top: "0", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", pointerEvents: "none" }} aria-hidden="true">
                  <label htmlFor="website">Ne pas remplir</label>
                  <input id="website" name="website" type="text" value={formData.website} onChange={e => handleChange("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </div>
                <div>
                  <Label htmlFor="name">Nom complet *</Label>
                  <Input id="name" type="text" required value={formData.name} onChange={e => handleChange("name", e.target.value)} placeholder="Votre nom" className="mt-2 h-11" />
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" required value={formData.email} onChange={e => handleChange("email", e.target.value)} placeholder="votre@email.com" className="mt-2 h-11" />
                </div>

                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" type="tel" value={formData.phone} onChange={e => handleChange("phone", e.target.value)} placeholder="+33 X XX XX XX XX" className="mt-2 h-11" />
                </div>

                <div>
                  <Label htmlFor="country">Pays *</Label>
                  <Select required value={formData.country} onValueChange={value => handleChange("country", value)}>
                    <SelectTrigger className="mt-2 h-11">
                      <SelectValue placeholder="Sélectionnez votre pays" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="France">France</SelectItem>
                      <SelectItem value="Maroc">Maroc</SelectItem>
                      <SelectItem value="Tunisie">Tunisie</SelectItem>
                      <SelectItem value="Algérie">Algérie</SelectItem>
                      <SelectItem value="Sénégal">Sénégal</SelectItem>
                      <SelectItem value="Côte d'Ivoire">Côte d'Ivoire</SelectItem>
                      <SelectItem value="Bénin">Bénin</SelectItem>
                      <SelectItem value="Cameroun">Cameroun</SelectItem>
                      <SelectItem value="République du Congo">République du Congo</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="Autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="type">Vous êtes... *</Label>
                  <Select required value={formData.type} onValueChange={value => handleChange("type", value)}>
                    <SelectTrigger className="mt-2 h-11">
                      <SelectValue placeholder="Sélectionnez votre profil" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecole">Une école / université</SelectItem>
                      <SelectItem value="entrepreneur">Un entrepreneur / dirigeant</SelectItem>
                      <SelectItem value="entreprise">Une entreprise</SelectItem>
                      <SelectItem value="etudiant">Un étudiant</SelectItem>
                      <SelectItem value="partenaire">Un partenaire potentiel</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <fieldset>
                  <legend className="text-sm font-medium leading-none">Ce qui vous intéresse *</legend>
                  <p className="mn-caption text-muted-foreground mt-1">Plusieurs choix possibles.</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {POLES.map(p => {
                      const actif = poles.includes(p.cle);
                      return (
                        <label
                          key={p.cle}
                          className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[10px] border p-3 transition-[border-color,background-color,box-shadow] duration-150 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${
                            actif ? "border-turquoise bg-turquoise/10 shadow-soft" : "border-foreground/10 hover:border-turquoise/50 hover:-translate-y-0.5"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="h-5 w-5 shrink-0 accent-[hsl(var(--mn-turquoise))]"
                            checked={actif}
                            aria-invalid={polesManquants || undefined}
                            ref={el => { if (p.cle === POLES[0].cle) premierPole.current = el; }}
                            onChange={() => basculerPole(p.cle)}
                          />
                          <span>
                            <span className="block text-sm font-medium text-foreground">{p.libelle}</span>
                            <span className="mn-caption block text-muted-foreground">{p.detail}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {poles.length === 0 && (
                    <p className={`mn-caption mt-2 ${polesManquants ? "text-destructive" : "text-muted-foreground"}`} role={polesManquants ? "alert" : undefined}>Choisissez au moins un pôle.</p>
                  )}
                </fieldset>

                <div>
                  <Label htmlFor="message">Votre message *</Label>
                  <Textarea id="message" required value={formData.message} onChange={e => handleChange("message", e.target.value)} placeholder="Parlez-nous de votre projet, vos besoins, vos objectifs..." rows={6} className="mt-2" />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Envoyer le message
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  En soumettant ce formulaire, vous acceptez que Mare Nostrum traite vos données 
                  pour répondre à votre demande.
                </p>
              </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="mn-cadre pt-4 pb-12 md:pb-20">
        <div className="mn-grille-filets grid-cols-2 md:grid-cols-4">
          {[
            { value: "24", label: "entreprises accompagnées" },
            { value: "135+", label: "experts actifs" },
            { value: "95%", label: "satisfaction clients" },
            { value: "48h", label: "délai de réponse max" },
          ].map(({ value, label }) => (
            <div key={label} className="p-5 md:p-7" data-r>
              <div className="mn-chiffre !text-[clamp(32px,20px+2.4vw,52px)] mb-2" data-compte>{value}</div>
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      </main>
      <Footer />
    </div>;
};
export default Contact;