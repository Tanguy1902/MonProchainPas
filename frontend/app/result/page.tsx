"use client";

import { trackEvent } from "@/lib/api";
import { Button } from "@/components/UI/Button";
import { Sparkles, RefreshCw, Trophy, Share2 } from "lucide-react";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

function ResultContent() {
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const stored = sessionStorage.getItem("predictionResult");
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      router.push("/quiz"); // Redirect if no result
    }
  }, [router]);

  useEffect(() => {
    // Trigger confetti on mount
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const field = result?.predicted_field;
  const score = result?.confidence;
  const percentage = score ? Math.round(score * 100) : 0;
  const universities = result?.recommended_universities || [];

  useEffect(() => {
    if (universities.length > 0) {
        universities.forEach((uni: any) => {
            if (uni.university_id) {
                trackEvent({ university_id: uni.university_id, event_type: "impression" });
            }
        });
    }
  }, [universities]);

  if (!result) return (
      <div className="text-white text-xl animate-pulse">Chargement des résultats...</div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, type: "spring" }}
      className="max-w-3xl w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden p-8 md:p-16 text-center space-y-10 border border-white/20"
    >
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mx-auto w-32 h-32 bg-gradient-to-tr from-yellow-300 to-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/50"
      >
        <Trophy className="w-16 h-16 text-white" />
      </motion.div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400">Ton avenir idéal est...</h2>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 pb-2"
        >
          {field}
        </motion.h1>
        
        {percentage > 0 && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-800 dark:text-slate-200 font-bold text-lg shadow-inner"
          >
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span>Match à <span className="text-blue-600">{percentage}%</span></span>
          </motion.div>
        )}
      </div>

      <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
        Félicitations ! Tes talents uniques et ta personnalité te destinent naturellement vers ce domaine passionnant.
      </p>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="w-full text-left bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 md:p-8"
      >
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            🏫 Où étudier {field} ?
        </h3>
        
        {universities.length === 0 ? (
            <p className="text-slate-500 italic">Aucune université recommandée pour le moment dans notre base de données.</p>
        ) : (
            <div className="grid gap-4 sm:grid-cols-2">
                {universities.map((uni: any, i: number) => (
                    <div key={i} className="bg-white dark:bg-slate-700 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-600 hover:shadow-md transition-shadow">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">{uni.university_name}</h4>
                        <p className="font-medium text-slate-800 dark:text-white mt-1">{uni.program_name}</p>
                        <div className="mt-3 text-sm text-slate-500 flex flex-col gap-1">
                            {uni.location && <span>📍 {uni.location}</span>}
                            {uni.website && (
                                <a 
                                    href={uni.website} 
                                    target="_blank" 
                                    className="hover:underline text-blue-500"
                                    onClick={() => {
                                        if (uni.university_id) {
                                            trackEvent({ university_id: uni.university_id, event_type: "click" });
                                        }
                                    }}
                                >
                                    🌐 Site web
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="pt-4 flex flex-col sm:flex-row gap-6 justify-center"
      >
        <Link href="/quiz">
          <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8">
            <RefreshCw className="mr-2 w-5 h-5" />
            Recommencer
          </Button>
        </Link>
        <Button size="lg" onClick={() => window.print()} className="w-full sm:w-auto text-lg px-8 shadow-xl shadow-blue-500/20">
          <Share2 className="mr-2 w-5 h-5" />
          Partager / Sauvegarder
        </Button>
      </motion.div>
    </motion.div>
  );
}

export default function ResultPage() {
    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2629&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
            <div className="relative z-10 w-full flex justify-center">
                <Suspense fallback={<div className="text-white text-2xl font-bold animate-pulse">Analyse en cours...</div>}>
                    <ResultContent />
                </Suspense>
            </div>
        </main>
    )
}
