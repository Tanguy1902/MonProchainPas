
import { Theme, themes } from "@/lib/questions";
import { Button } from "../UI/Button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface WorldCardProps {
  theme: Theme;
  onStart: () => void;
}

export function WorldCard({ theme, onStart }: WorldCardProps) {
  const data = themes[theme];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, type: "spring" }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-10"
    >
      <motion.div 
        animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className={`w-40 h-40 ${data.color} rounded-full flex items-center justify-center shadow-2xl ring-8 ring-white/50 dark:ring-white/10`}
      >
        <span className="text-7xl drop-shadow-lg">🌍</span>
      </motion.div>
      
      <div className="space-y-6 max-w-lg">
        <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-black text-slate-800 dark:text-white"
        >
          Bienvenue dans <br/>
          <span className={`bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600`}>
            {data.label}
          </span>
        </motion.h2>
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl text-slate-500 dark:text-slate-400 font-medium"
        >
          {data.description}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Button size="lg" onClick={onStart} className="text-xl px-12 py-5 rounded-full shadow-xl group">
          Commencer l'exploration
          <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
        </Button>
      </motion.div>
    </motion.div>
  );
}
