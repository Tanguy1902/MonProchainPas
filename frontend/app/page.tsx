
"use client";

import Link from "next/link";
import { Button } from "@/components/UI/Button";
import { ArrowRight, Sparkles, Rocket, Brain, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 text-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />

        {/* Header / Navigation */}
        <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50 max-w-7xl mx-auto w-full"
        >
            <div className="font-bold text-xl tracking-tighter text-slate-800 dark:text-white">
                MonProchainPas<span className="text-blue-500">.</span>
            </div>
            <div className="flex gap-4">
                <Link href="/university/login">
                    <Button variant="ghost" size="sm" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                        Espace Université
                    </Button>
                </Link>
                <Link href="/university/register">
                    <Button variant="outline" size="sm" className="hidden sm:inline-flex border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                        Inscrire mon établissement
                    </Button>
                </Link>
            </div>
        </motion.nav>

      {/* Background Floating Elements */}
      <motion.div 
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[5%] text-purple-300 dark:text-purple-800 opacity-40 blur-sm"
      >
        <Brain size={120} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 40, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-[10%] text-blue-300 dark:text-blue-800 opacity-40 blur-sm"
      >
        <Target size={140} />
      </motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px] -z-10"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-pink-400/20 rounded-full blur-[100px] -z-10"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl w-full z-10 flex flex-col items-center gap-12"
      >
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-sm"
            >
                <Sparkles size={16} className="text-yellow-500" />
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">L'orientation nouvelle génération</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 dark:text-white">
                Trouve ta voie <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient">
                    en 5 minutes.
                </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Pas de longs questionnaires ennuyeux. Une expérience interactive et visuelle pour découvrir le métier qui te correspond vraiment.
            </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/quiz">
            <Button size="lg" className="group text-xl px-10 py-8 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
              <span className="mr-3 font-bold">Commencer l'aventure</span> 
              <Rocket className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Features Bento Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-8"
        >
            <FeatureCard 
                icon={<Target className="w-8 h-8 text-blue-500" />}
                title="Précis"
                desc="Basé sur une IA entraînée sur 100k+ profils réels."
                delay={0.1}
            />
            <FeatureCard 
                icon={<Zap className="w-8 h-8 text-yellow-500" />}
                title="Rapide"
                desc="5 univers, 50 choix visuels. Fini les prises de tête."
                delay={0.2}
            />
             <FeatureCard 
                icon={<Brain className="w-8 h-8 text-purple-500" />}
                title="Concret"
                desc="Découvre les universités qui te correspondent."
                delay={0.3}
            />
        </motion.div>
      </motion.div>
    </main>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
    return (
        <motion.div 
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + delay }}
            className="flex flex-col items-start p-6 rounded-3xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/40 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all"
        >
            <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm mb-4">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-left text-sm leading-relaxed">{desc}</p>
        </motion.div>
    )
}
