import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Rocket, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnhancedSEOHead from "@/components/EnhancedSEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ylookProgramme from "@/assets/ylook-programme.jpg";

const questions = [
  {
    id: 1,
    question: "Où en êtes-vous avec votre idée de projet ?",
    options: [
      { text: "J'ai une idée mais elle n'est pas encore claire", score: 1 },
      { text: "Mon idée est définie mais pas validée auprès de clients potentiels", score: 2 },
      { text: "J'ai validé mon idée avec des premiers retours clients", score: 3 },
      { text: "J'ai déjà des clients ou utilisateurs", score: 4 }
    ]
  },
  {
    id: 2,
    question: "Avez-vous un modèle économique défini ?",
    options: [
      { text: "Je n'y ai pas encore réfléchi", score: 1 },
      { text: "J'ai quelques idées mais rien de formalisé", score: 2 },
      { text: "Mon modèle est défini mais pas encore testé", score: 3 },
      { text: "Mon modèle génère déjà des revenus", score: 4 }
    ]
  },
  {
    id: 3,
    question: "Quel temps pouvez-vous consacrer à votre projet ?",
    options: [
      { text: "Quelques heures par semaine", score: 1 },
      { text: "Un jour par semaine", score: 2 },
      { text: "Plusieurs jours par semaine", score: 3 },
      { text: "Temps plein ou presque", score: 4 }
    ]
  },
  {
    id: 4,
    question: "Avez-vous une équipe ?",
    options: [
      { text: "Je suis seul(e) pour l'instant", score: 1 },
      { text: "J'ai identifié des personnes potentielles", score: 2 },
      { text: "J'ai des co-fondateurs ou collaborateurs réguliers", score: 3 },
      { text: "J'ai une équipe structurée avec des rôles définis", score: 4 }
    ]
  },
  {
    id: 5,
    question: "Quel est votre niveau de connaissance de votre marché ?",
    options: [
      { text: "Je connais peu mon marché", score: 1 },
      { text: "J'ai fait quelques recherches", score: 2 },
      { text: "Je connais bien mon marché et mes concurrents", score: 3 },
      { text: "J'ai une expertise approfondie de mon secteur", score: 4 }
    ]
  },
  {
    id: 6,
    question: "Avez-vous déjà entrepris avant ?",
    options: [
      { text: "C'est ma première expérience entrepreneuriale", score: 1 },
      { text: "J'ai travaillé dans une startup ou PME", score: 2 },
      { text: "J'ai déjà lancé un projet (même non abouti)", score: 3 },
      { text: "J'ai déjà créé et géré une entreprise", score: 4 }
    ]
  },
  {
    id: 7,
    question: "Quel est l'impact social ou environnemental visé par votre projet ?",
    options: [
      { text: "Je n'y ai pas encore réfléchi spécifiquement", score: 1 },
      { text: "J'ai une intention d'impact mais pas formalisée", score: 2 },
      { text: "L'impact est au cœur de mon projet avec des objectifs définis", score: 3 },
      { text: "Je mesure déjà mon impact avec des indicateurs", score: 4 }
    ]
  },
  {
    id: 8,
    question: "Avez-vous des besoins de financement identifiés ?",
    options: [
      { text: "Je ne sais pas encore", score: 1 },
      { text: "J'ai une idée approximative de mes besoins", score: 2 },
      { text: "J'ai un budget prévisionnel détaillé", score: 3 },
      { text: "J'ai déjà obtenu des financements", score: 4 }
    ]
  }
];

const TestMaturiteProjet = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const titreQuestion = useRef<HTMLHeadingElement>(null);
  const titreResultat = useRef<HTMLHeadingElement>(null);
  const premierRendu = useRef(true);

  // Après une réponse, le focus passe au titre de la question suivante (ou du résultat).
  useEffect(() => {
    if (premierRendu.current) { premierRendu.current = false; return; }
    (showResults ? titreResultat.current : titreQuestion.current)?.focus({ preventScroll: true });
  }, [currentQuestion, showResults]);

  const naviguerChoix = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const touches = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!touches.includes(e.key)) return;
    const choix = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
    const i = choix.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const pas = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    choix[(i + pas + choix.length) % choix.length].focus();
  };

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  const totalScore = answers.reduce((sum, score) => sum + score, 0);
  const maxScore = questions.length * 4;
  const percentage = Math.round((totalScore / maxScore) * 100);

  const getResult = () => {
    if (percentage < 40) {
      return {
        level: "Tremplin",
        icon: Sparkles,
        color: "text-turquoise",
        bgColor: "bg-turquoise/10",
        description: "Vous êtes au début de votre aventure entrepreneuriale. Le programme Tremplin est idéal pour valider votre idée et poser les bases solides de votre projet.",
        recommendation: "Nous vous recommandons de rejoindre notre programme Tremplin pour structurer votre idée et la valider auprès de vos futurs clients."
      };
    } else if (percentage < 70) {
      return {
        level: "Ascension",
        icon: Rocket,
        color: "text-turquoise",
        bgColor: "bg-turquoise/10",
        description: "Votre projet a des fondations solides. Le programme Ascension vous aidera à structurer votre croissance et à passer au niveau supérieur.",
        recommendation: "Le programme Ascension est fait pour vous ! Avec un accompagnement régulier, vous pourrez accélérer votre développement."
      };
    } else {
      return {
        level: "Élite",
        icon: Users,
        color: "text-turquoise",
        bgColor: "bg-turquoise/10",
        description: "Votre projet est mature et structuré. Le programme Élite vous offrira un accompagnement premium pour maximiser votre impact et votre croissance.",
        recommendation: "Félicitations ! Votre projet est prêt pour un accompagnement Élite avec un mentorat intensif et un accès privilégié à notre réseau."
      };
    }
  };

  const result = getResult();
  const ResultIcon = result.icon;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "name": "Test de Maturité Projet Entrepreneurial",
    "description": "Évaluez la maturité de votre projet entrepreneurial en 5 minutes et découvrez le programme d'accompagnement adapté.",
    "provider": {
      "@type": "Organization",
      "name": "Mare Nostrum"
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <EnhancedSEOHead
        sansFilAuto
        title="Test de maturité de projet entrepreneurial | Mare Nostrum"
        description="Évaluez la maturité de votre projet entrepreneurial en 5 minutes. Test gratuit pour découvrir le programme d'accompagnement adapté à votre situation."
        keywords="test projet entrepreneurial, évaluation startup, maturité projet, diagnostic entrepreneur, quiz entrepreneuriat"
        structuredData={pageSchema}
        
      />
      <Header />
      <main id="contenu" className="flex-1">

      {/* Hero Section */}
      <PageHero
        fond={ylookProgramme}
        breadcrumbs={
          <Breadcrumbs
                        items={[
                          { label: "Entrepreneurs", href: "/entrepreneurs/accompagnement-francophonie-afrique" },
                          { label: "Test maturité", href: "/entrepreneurs/test-maturite-projet" }
                        ]}
                      />
        }
        title="Test de Maturité Projet"
        subtitle="Évaluez votre projet en 5 minutes et découvrez le programme adapté"
      />

      {/* Quiz : panneau unique, choix en cartes, progression lumineuse */}
      <section className="mn-section flex-1 pt-4 md:pt-4">
        <div className="mn-cadre">
          <div className="max-w-2xl mx-auto">
            {!showResults ? (
              <div className="mn-panneau p-5 sm:p-8 md:p-10" data-r>
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-muted-foreground mb-3">
                    <span aria-live="polite" aria-atomic="true">Question {currentQuestion + 1} / {questions.length}</span>
                    <span className="font-semibold text-turquoise">{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-foreground/10 rounded-full overflow-hidden" role="progressbar" aria-label="Progression du test" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((currentQuestion + 1) / questions.length) * 100)}>
                    <div
                      className="h-full bg-turquoise rounded-full shadow-[0_0_12px_hsl(var(--mn-turquoise)/0.7)] transition-all duration-500 ease-out"
                      style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div key={currentQuestion} className="mn-entree">
                  {/* Question */}
                  <h2 id="question-titre" ref={titreQuestion} tabIndex={-1} className="mn-titre-section !text-[clamp(24px,20px+1.4vw,34px)] text-foreground mb-8 outline-none">
                    {questions[currentQuestion].question}
                  </h2>

                  {/* Options */}
                  <div className="space-y-3" role="radiogroup" aria-labelledby="question-titre" onKeyDown={naviguerChoix}>
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        type="button"
                        role="radio"
                        aria-checked="false"
                        onClick={() => handleAnswer(option.score)}
                        className="group w-full min-h-14 flex items-center gap-4 text-left px-4 sm:px-5 py-4 rounded-xl border border-border bg-foreground/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:border-turquoise/50 hover:bg-foreground/[0.06] focus-visible:border-turquoise focus-visible:bg-turquoise/10 active:border-turquoise active:bg-turquoise/10 active:scale-[0.99] motion-reduce:active:scale-100"
                      >
                        <span aria-hidden="true" className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-foreground/10 text-sm font-bold text-muted-foreground transition-colors group-hover:bg-turquoise/15 group-hover:text-turquoise">
                          {["A", "B", "C", "D"][index]}
                        </span>
                        <span className="text-[15px] leading-snug text-foreground/90 group-hover:text-foreground">{option.text}</span>
                        <ArrowRight className="ml-auto h-4 w-4 flex-shrink-0 text-turquoise opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                {currentQuestion > 0 && (
                  <button
                    onClick={handleBack}
                    className="mt-6 min-h-11 text-muted-foreground hover:text-foreground inline-flex items-center transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Question précédente
                  </button>
                )}
              </div>
            ) : (
              <div className="mn-bord-vivant rounded-[24px] p-6 sm:p-8 md:p-10 text-center mn-entree">
                {/* Result Icon */}
                <div className={`${result.bgColor} w-20 h-20 rounded-full ring-1 ring-turquoise/30 flex items-center justify-center mx-auto mb-6`}>
                  <ResultIcon className={`h-10 w-10 ${result.color}`} />
                </div>

                {/* Score */}
                <div className="mb-6">
                  <p className="text-muted-foreground mb-2">Votre score</p>
                  <p className="mn-chiffre">{percentage}%</p>
                </div>

                {/* Result Level */}
                <h2 ref={titreResultat} tabIndex={-1} className="mn-titre-section !text-[clamp(26px,20px+1.6vw,38px)] text-foreground mb-4 outline-none">
                  Programme recommandé : {result.level}
                </h2>

                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  {result.description}
                </p>

                <div className="mn-panneau p-6 mb-8 text-left">
                  <h3 className="font-semibold text-foreground mb-2">Notre recommandation</h3>
                  <p className="text-muted-foreground">{result.recommendation}</p>
                </div>

                {/* Actions */}
                <div className="mn-cta-row mn-cta-row--center">
                  <Button asChild size="lg">
                    <Link to="/entrepreneurs/accompagnement-francophonie-afrique">
                      Découvrir le programme {result.level}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="verre" size="lg" onClick={handleRestart}>
                    Refaire le test
                  </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    Vous souhaitez un accompagnement personnalisé ?
                  </p>
                  <Link
                    to="/entrepreneurs/mentorat-individuel"
                    className="group inline-flex min-h-11 items-center font-medium text-turquoise"
                  >
                    Découvrir notre mentorat individuel
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default TestMaturiteProjet;
