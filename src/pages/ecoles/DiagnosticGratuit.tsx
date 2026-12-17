import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, ArrowRight, Clock, Target, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import formationWorkshopFond from "@/assets/formation-workshop.jpg";
import { useAntiRobot } from "@/hooks/useAntiRobot";

const DiagnosticGratuit = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    position: "",
    schoolType: "",
    studentCount: "",
    message: ""
  });

  const antiRobot = useAntiRobot();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (antiRobot.estRobot()) return;
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        country: "France",
        type: "diagnostic-ecole",
        message: `Diagnostic École - ${formData.organization} (${formData.schoolType}) - ${formData.studentCount} étudiants - Poste: ${formData.position} - Message: ${formData.message}`
      });

      if (error) throw error;

      toast({
        title: "Demande envoyée",
        description: "Nous vous recontacterons sous 48h pour planifier votre diagnostic.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        position: "",
        schoolType: "",
        studentCount: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: "Combien de temps dure le diagnostic ?",
      answer: "Le diagnostic dure environ 30 minutes. C'est un échange structuré pour comprendre vos besoins, vos contraintes et vos objectifs en matière d'entrepreneuriat étudiant."
    },
    {
      question: "Que contient le diagnostic ?",
      answer: "Nous analysons votre situation actuelle, identifions les opportunités, et vous proposons des recommandations concrètes adaptées à votre établissement et votre budget."
    },
    {
      question: "Y a-t-il un engagement après le diagnostic ?",
      answer: "Aucun engagement. Le diagnostic est gratuit et sans obligation. Vous recevrez un compte-rendu avec nos recommandations que vous êtes libre de suivre ou non."
    }
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Diagnostic Entrepreneuriat École Gratuit",
    "description": "Évaluation gratuite de 30 minutes pour identifier les meilleures opportunités d'intégration de l'entrepreneuriat dans votre établissement.",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "EUR"
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        sansFilAuto
        title="Diagnostic gratuit entrepreneuriat école | Mare Nostrum"
        description="Demandez votre diagnostic gratuit de 30 minutes pour intégrer l'entrepreneuriat dans votre établissement. Sans engagement."
        keywords="diagnostic entrepreneuriat école, évaluation programme entrepreneurial, audit pédagogique gratuit, conseil formation entrepreneuriale"
        structuredData={pageSchema}
        faqSchema={faqs}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* Hero Section */}
      <PageHero
        fond={formationWorkshopFond}
        breadcrumbs={
          <Breadcrumbs
                        items={[
                          { label: "Écoles", href: "/ecoles/transformation-entrepreneuriale" },
                          { label: "Diagnostic gratuit", href: "/ecoles/diagnostic-gratuit" }
                        ]}
                      />
        }
        title="Diagnostic Entrepreneuriat Gratuit"
        subtitle="30 minutes pour identifier les meilleures opportunités pour votre établissement"
      />

      {/* Avantages à gauche (collant), formulaire dans un panneau à bordure vivante à droite */}
      <section className="mn-section pt-6 md:pt-6">
        <div className="mn-cadre">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            {/* Benefits */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="mn-titre-section text-foreground mb-10" data-r>
                Ce que vous obtiendrez
              </h2>

              <ol className="relative space-y-8 border-l border-border pl-8">
                {[
                  { Icon: Target, titre: "Analyse de votre situation", texte: "Nous évaluons vos dispositifs actuels, vos objectifs et vos contraintes pour comprendre votre contexte." },
                  { Icon: Users, titre: "Recommandations personnalisées", texte: "Des propositions concrètes adaptées à votre établissement, votre budget et votre calendrier." },
                  { Icon: Clock, titre: "Plan d'action clair", texte: "Un compte-rendu avec les prochaines étapes pour lancer ou renforcer votre programme entrepreneurial." },
                ].map(({ Icon, titre, texte }) => (
                  <li key={titre} className="group relative" data-r>
                    <span className="absolute -left-[3.25rem] top-0 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-turquoise ring-1 ring-turquoise/30 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-bold text-lg tracking-tight text-foreground mb-2">{titre}</h3>
                    <p className="text-muted-foreground">{texte}</p>
                  </li>
                ))}
              </ol>

              <div className="mn-grille-filets mt-10 grid-cols-2" data-r>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground mb-2">Durée</p>
                  <p className="text-xl font-bold text-foreground">30 minutes</p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground mb-2">Format</p>
                  <p className="text-foreground">Visioconférence ou téléphone</p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/ecoles/transformation-entrepreneuriale"
                  className="group inline-flex min-h-11 items-center font-medium text-foreground transition-colors hover:text-turquoise"
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180 transition-transform group-hover:-translate-x-1" />
                  Retour aux programmes écoles
                </Link>
              </div>
            </div>

            {/* Form */}
            <div className="mn-bord-vivant rounded-[20px] p-6 md:p-10" data-r>
              <h2 className="text-2xl font-bold tracking-tight text-foreground mb-8">
                Demander mon diagnostic gratuit
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {antiRobot.champPiege}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="diag-name" className="block text-sm font-medium text-foreground mb-2">
                      Nom complet *
                    </label>
                    <Input
                      id="diag-name"
                      className="h-11"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <label htmlFor="diag-email" className="block text-sm font-medium text-foreground mb-2">
                      Email professionnel *
                    </label>
                    <Input
                      id="diag-email"
                      className="h-11"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jean.dupont@ecole.fr"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="diag-phone" className="block text-sm font-medium text-foreground mb-2">
                      Téléphone
                    </label>
                    <Input
                      id="diag-phone"
                      className="h-11"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                  <div>
                    <label htmlFor="diag-organization" className="block text-sm font-medium text-foreground mb-2">
                      Établissement *
                    </label>
                    <Input
                      id="diag-organization"
                      className="h-11"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Nom de votre école"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="diag-position" className="block text-sm font-medium text-foreground mb-2">
                      Votre fonction *
                    </label>
                    <Input
                      id="diag-position"
                      className="h-11"
                      required
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      placeholder="Directeur pédagogique"
                    />
                  </div>
                  <div>
                    <label htmlFor="diag-schoolType" className="block text-sm font-medium text-foreground mb-2">
                      Type d'établissement *
                    </label>
                    <Select
                      value={formData.schoolType}
                      onValueChange={(value) => setFormData({ ...formData, schoolType: value })}
                    >
                      <SelectTrigger id="diag-schoolType" className="h-11">
                        <SelectValue placeholder="Sélectionnez" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ecole-commerce">École de commerce</SelectItem>
                        <SelectItem value="universite">Université</SelectItem>
                        <SelectItem value="ecole-ingenieur">École d'ingénieurs</SelectItem>
                        <SelectItem value="iut">IUT</SelectItem>
                        <SelectItem value="lycee">Lycée</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="diag-studentCount" className="block text-sm font-medium text-foreground mb-2">
                    Nombre d'étudiants concernés
                  </label>
                  <Select
                    value={formData.studentCount}
                    onValueChange={(value) => setFormData({ ...formData, studentCount: value })}
                  >
                    <SelectTrigger id="diag-studentCount" className="h-11">
                      <SelectValue placeholder="Sélectionnez" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="moins-50">Moins de 50</SelectItem>
                      <SelectItem value="50-100">50 - 100</SelectItem>
                      <SelectItem value="100-300">100 - 300</SelectItem>
                      <SelectItem value="300-500">300 - 500</SelectItem>
                      <SelectItem value="plus-500">Plus de 500</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label htmlFor="diag-message" className="block text-sm font-medium text-foreground mb-2">
                    Vos objectifs / questions
                  </label>
                  <Textarea
                    id="diag-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez brièvement vos attentes..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Envoi en cours..." : "Demander mon diagnostic gratuit"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  En soumettant ce formulaire, vous acceptez d'être recontacté par Mare Nostrum.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        title="Questions fréquentes"
        faqs={faqs}
      />

      </main>
      <Footer />
    </div>
  );
};

export default DiagnosticGratuit;
