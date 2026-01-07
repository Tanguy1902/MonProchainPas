
"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { questions, Theme, themes } from "@/lib/questions";
import { submitPrediction } from "@/lib/api";
import { WorldCard } from "@/components/Game/WorldCard";
import { TraitSlider } from "@/components/Game/TraitSlider";
import { Button } from "@/components/UI/Button";
import { ProgressBar } from "@/components/UI/ProgressBar";
import { Loader2 } from "lucide-react";

export default function QuizPage() {
  const router = useRouter();
  
  // State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentThemeIndex, setCurrentThemeIndex] = useState(0);
  const [isThemeIntro, setIsThemeIntro] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Derived state
  const themeKeys = useMemo(() => Object.keys(themes) as Theme[], []);
  const currentTheme = themeKeys[currentThemeIndex];
  
  const currentQuestions = useMemo(() => 
    questions.filter(q => q.theme === currentTheme), 
  [currentTheme]);

  const progress = Object.keys(answers).length;
  const totalQuestions = questions.length;

  // Handlers
  const handleAnswer = (key: string, value: number) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNextTheme = async () => {
    // Check if all questions in current theme are answered
    if (currentQuestions.some(q => answers[q.key] === undefined)) {
      alert("N'oublie pas de répondre à toutes les questions !");
      return;
    }

    if (currentThemeIndex < themeKeys.length - 1) {
      setCurrentThemeIndex(prev => prev + 1);
      setIsThemeIntro(true);
      window.scrollTo(0, 0);
    } else {
      await handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await submitPrediction(answers);

      // Store result in sessionStorage to pass rich data to result page
      sessionStorage.setItem("predictionResult", JSON.stringify(result));
      router.push("/result");
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors de l'analyse.");
      setIsSubmitting(false);
    }
  };

  // Render Intro Card
  if (isThemeIntro) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <WorldCard 
          theme={currentTheme} 
          onStart={() => setIsThemeIntro(false)} 
        />
      </main>
    );
  }

  // Render Questions
  return (
    <main className="min-h-screen p-6 bg-slate-50 dark:bg-slate-950 pb-24">
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        {/* Header */}
        <div className="space-y-4 sticky top-0 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-sm z-10 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              {themes[currentTheme].label}
            </h2>
            <span className="text-sm font-medium text-slate-500">
              {Math.round((progress / totalQuestions) * 100)}% complété
            </span>
          </div>
          <ProgressBar current={progress} total={totalQuestions} />
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {currentQuestions.map((q) => (
            <TraitSlider
              key={q.key}
              label={q.label}
              icon={q.icon}
              value={answers[q.key] ?? 0}
              onChange={(val) => handleAnswer(q.key, val)}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-end pt-8">
          <Button 
            size="lg" 
            onClick={handleNextTheme}
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin mr-2" />
            ) : currentThemeIndex === themeKeys.length - 1 ? (
              "Voir mon résultat final ✨"
            ) : (
              "Monde Suivant ➡️"
            )}
          </Button>
        </div>
      </div>
    </main>
  );
}
