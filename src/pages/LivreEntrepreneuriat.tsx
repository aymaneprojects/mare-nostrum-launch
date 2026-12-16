import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, Download, GraduationCap, Target, Users, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import FondPhoto from "@/components/FondPhoto";
import fondAtelier from "@/assets/atelier-rose.jpg";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import livreBlancCover from "@/assets/livre-blanc-cover.png";
import { EVT, track } from "@/lib/analytics";
import { useAntiRobot } from "@/hooks/useAntiRobot";
const formSchema = z.object({
  firstName: z.string().trim().min(2, {
    message: "Le prénom doit contenir au moins 2 caractères"
  }).max(100),
  lastName: z.string().trim().min(2, {
    message: "Le nom doit contenir au moins 2 caractères"
  }).max(100),
  email: z.string().trim().email({
    message: "Email invalide"
  }).max(255),
  phone: z.string().trim().min(10, {
    message: "Téléphone invalide"
  }).max(20),
  country: z.string().min(1, {
    message: "Pays requis"
  }),
  organization: z.string().trim().min(2, {
    message: "Organisation requise"
  }).max(200),
  position: z.string().trim().min(2, {
    message: "Fonction requise"
  }).max(100),
  schoolType: z.string().min(1, {
    message: "Type d'établissement requis"
  }),
  rgpd: z.boolean().refine(val => val === true, {
    message: "Vous devez accepter la politique de confidentialité"
  })
});
type FormData = z.infer<typeof formSchema>;
const LivreEntrepreneuriat = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    toast
  } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      organization: "",
      position: "",
      schoolType: "",
      rgpd: false
    }
  });
  const antiRobot = useAntiRobot();
  const onSubmit = async (data: FormData) => {
    if (antiRobot.estRobot()) return;
    setIsSubmitting(true);
    try {
      // Save to database
      const {
        error: dbError
      } = await supabase.from('livre_blanc_submissions').insert([{
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        country: data.country,
        organization: data.organization,
        position: data.position,
        school_type: data.schoolType
      }]);
      if (dbError) throw dbError;

      // Send email with livre blanc
      const {
        error
      } = await supabase.functions.invoke('send-livre-blanc', {
        body: data
      });
      if (error) throw error;

      // Send data to n8n webhook via proxy
      try {
        await supabase.functions.invoke('webhook-proxy', {
          body: { 
            type: 'livre-blanc', 
            data: {
              firstName: data.firstName,
              lastName: data.lastName,
              email: data.email,
              phone: data.phone,
              country: data.country,
              organization: data.organization,
              position: data.position,
              schoolType: data.schoolType
            }
          }
        });
      } catch (webhookError) {
        console.error("Webhook error:", webhookError);
      }
      track(EVT.generateLead, { form: "livre-blanc" });
      setIsSuccess(true);
      toast({
        title: "Livre Blanc envoyé!",
        description: "Consultez votre boîte mail pour télécharger le Livre Blanc."
      });
      form.reset();
    } catch (error: any) {
      console.error('Error:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer."
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead 
        title="Livre blanc pédagogie entrepreneuriale | Mare Nostrum" 
        description="Téléchargez le livre blanc Mare Nostrum sur la pédagogie entrepreneuriale : bonnes pratiques pour intégrer l'entrepreneuriat dans votre école. Gratuit." 
        keywords="livre blanc entrepreneuriat, pedagogie entrepreneuriale, education entrepreneuriale, formation entrepreneuriat ecole, entrepreneuriat etudiant, innovation pedagogique, mare nostrum livre blanc"
        
      />
      <Header />
      
      <main id="contenu" className="flex-1">
        {/* ── Héros : titre et couverture à gauche, formulaire à droite ── */}
        <section className="relative overflow-hidden -mt-24 pt-24 md:-mt-28 md:pt-28">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 md:block"><FondPhoto src={fondAtelier} cote="plein" /></div>
          <div className="mn-fond-heros" aria-hidden="true">
            <span className="mn-faisceau" style={{ left: "12%" }} />
            <span className="mn-faisceau" style={{ left: "58%" }} />
          </div>
          <div className="mn-cadre relative z-10 py-14 md:py-24">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                {/* Left Column - Text Content */}
                <div className="flex flex-col justify-center">
                  <h1 className="mn-titre-heros !text-[clamp(34px,14px+3.2vw,60px)] mn-entree text-foreground mb-6 break-words" style={{ ["--i" as string]: 1 }}>
                    Livre Blanc
                    <span className="block text-turquoise mt-2">Pédagogie Entrepreneuriale 2025</span>
                  </h1>
                  <p className="mn-chapo mn-entree mb-12" style={{ ["--i" as string]: 2 }}>
                    Découvrez les clés pour intégrer l'esprit entrepreneurial dans vos programmes éducatifs
                  </p>
                  <div className="mn-entree mb-8" style={{ ["--i" as string]: 3 }}>
                    <div className="inline-block rounded-[22px] p-5 md:p-8" style={{ background: "radial-gradient(ellipse 80% 70% at 50% 40%, hsl(var(--mn-turquoise) / 0.18), transparent 75%)" }}>
                      <img fetchPriority="high" decoding="async" width={794} height={1106}
                        src={livreBlancCover}
                        alt="Couverture du Livre Blanc - Former à l'entrepreneuriat responsable"
                        className="rounded-md w-full max-w-[18rem] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-rotate-1 hover:scale-[1.03] motion-reduce:transition-none"
                        style={{
                          boxShadow: '0 30px 80px -20px hsl(var(--mn-turquoise) / 0.35), 0 10px 30px -10px hsl(var(--mn-ink) / 0.8)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column - Form */}
                <div className="lg:mt-0">
                  {isSuccess ? <div className="mn-bord-vivant rounded-[20px] text-center p-12">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-turquoise/10 ring-1 ring-turquoise/30 mb-6">
                        <Download className="w-10 h-10 text-turquoise" />
                      </div>
                      <h2 className="mn-titre-section mb-4 text-foreground">Merci!</h2>
                      <p className="text-lg text-muted-foreground mb-2">
                        Le Livre Blanc a été envoyé à votre adresse email.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Consultez votre boîte de réception (et vos spams si besoin).
                      </p>
                    </div> : <div className="mn-bord-vivant rounded-[20px] p-6 md:p-10 mn-entree" style={{ ["--i" as string]: 2 }}>
                      <h2 className="mn-titre-carte text-foreground mb-2">
                        Recevez le Livre Blanc par Email
                      </h2>
                      <p className="text-muted-foreground mb-6">
                        Remplissez le formulaire ci-dessous
                      </p>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                          {antiRobot.champPiege}
                          <div className="grid md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="firstName" render={({
                          field
                        }) => <FormItem>
                                  <FormLabel>Prénom *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Jean" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>} />
                            <FormField control={form.control} name="lastName" render={({
                          field
                        }) => <FormItem>
                                  <FormLabel>Nom *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Dupont" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>} />
                          </div>

                          <FormField control={form.control} name="email" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Email *</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="jean.dupont@ecole.fr" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="phone" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Téléphone *</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder="06 12 34 56 78" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="country" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Pays *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Sélectionnez votre pays" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="France">France</SelectItem>
                                    <SelectItem value="Maroc">Maroc</SelectItem>
                                    <SelectItem value="Tunisie">Tunisie</SelectItem>
                                    <SelectItem value="Autre">Autre</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="organization" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Établissement *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Nom de votre école/université" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="position" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Fonction *</FormLabel>
                                <FormControl>
                                  <Input placeholder="Directeur, Responsable pédagogique..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="schoolType" render={({
                        field
                      }) => <FormItem>
                                <FormLabel>Type d'établissement *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Sélectionnez un type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="ecole-publique">École publique</SelectItem>
                                    <SelectItem value="ecole-privee">École privée</SelectItem>
                                    <SelectItem value="universite">Université</SelectItem>
                                    <SelectItem value="cfa">CFA</SelectItem>
                                    <SelectItem value="business-school">Business School</SelectItem>
                                    <SelectItem value="autre">Autre</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>} />

                          <FormField control={form.control} name="rgpd" render={({
                        field
                      }) => <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    aria-labelledby="rgpd-livre-texte"
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel id="rgpd-livre-texte" className="text-sm font-normal">
                                    J'accepte que mes données soient traitées conformément à la{" "}
                                    <a href="/confidentialite" target="_blank" className="mn-link-u text-turquoise">
                                      politique de confidentialité
                                    </a>{" "}
                                    de Mare Nostrum. *
                                  </FormLabel>
                                  <FormMessage />
                                </div>
                              </FormItem>} />

                          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                            {isSubmitting ? <>
                                <Loader2 className="animate-spin" aria-hidden="true" />
                                Envoi en cours...
                              </> : <>
                                Recevoir le Livre Blanc par Email
                                <Download aria-hidden="true" />
                              </>}
                          </Button>
                        </form>
                      </Form>
                    </div>}
                </div>
              </div>
          </div>
        </section>

        {/* ── Ce que vous allez découvrir : titre collant + liste à filets ── */}
        <section className="mn-section border-t border-border">
          <div className="mn-cadre grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="mn-titre-section text-foreground" data-r>
                  Ce que vous allez découvrir
                </h2>
              </div>
            </div>
            <div className="lg:col-span-7 divide-y divide-border border-y border-border">
              {[
                { Icon: Target, t: "Méthodes Innovantes", d: "Les approches pédagogiques les plus efficaces pour développer l'esprit entrepreneurial" },
                { Icon: GraduationCap, t: "Cas Pratiques", d: "Des exemples concrets d'implémentation dans différents types d'établissements" },
                { Icon: Users, t: "Résultats Mesurables", d: "L'impact de la pédagogie entrepreneuriale sur vos étudiants et votre établissement" },
              ].map(({ Icon, t, d }) => (
                <div key={t} className="group flex gap-5 py-8 md:gap-8 md:py-10" data-r>
                  <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-turquoise/10 text-turquoise ring-1 ring-turquoise/25 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mn-titre-carte text-foreground mb-2">{t}</h3>
                    <p className="text-muted-foreground">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>;
};
export default LivreEntrepreneuriat;