
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TraitSliderProps {
  value: number;
  onChange: (val: number) => void;
  label: string;
  icon?: any;
}

export function TraitSlider({ value, onChange, label, icon: Icon }: TraitSliderProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  return (
    <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-center gap-4 mb-6">
        {Icon && (
            <div className={`p-3 rounded-2xl ${value > 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'} transition-all duration-300`}>
                <Icon size={24} />
            </div>
        )}
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{label}</h3>
      </div>

      <div className="flex gap-1.5 h-14 sm:h-16">
        {[...Array(10)].map((_, i) => {
          const level = i + 1;
          const isActive = level <= (hoverValue ?? value);
          const isHovered = hoverValue !== null && level <= hoverValue;

          return (
            <motion.button
              key={i}
              type="button"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className={`flex-1 rounded-xl transition-colors duration-200 relative group
                ${isActive ? 'bg-gradient-to-t from-blue-500 to-cyan-400' : 'bg-slate-100 dark:bg-slate-700'}
              `}
              onClick={() => onChange(level)}
              onMouseEnter={() => setHoverValue(level)}
              onMouseLeave={() => setHoverValue(null)}
              aria-label={`Note ${level} sur 10`}
            >
              <AnimatePresence>
                {isHovered && hoverValue === level && (
                    <motion.span 
                        initial={{ opacity: 0, y: 10, scale: 0.5 }}
                        animate={{ opacity: 1, y: -40, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="absolute left-1/2 -translate-x-1/2 bg-slate-900 text-white font-bold text-sm px-3 py-1.5 rounded-lg shadow-xl z-20 whitespace-nowrap"
                    >
                        {level} / 10
                    </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
      
      <div className="flex justify-between mt-3 text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
        <span>Pas du tout</span>
        <span>À la folie</span>
      </div>
    </motion.div>
  );
}
