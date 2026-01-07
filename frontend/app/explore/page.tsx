
"use client";

import { useState, useEffect } from "react";
import { searchPrograms } from "@/lib/api";
import { Button } from "@/components/UI/Button";
import { Search, GraduationCap, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ExplorePage() {
    const [query, setQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
    const [results, setResults] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const categories = ["Tout", "Informatique", "Droit", "Commerce", "Santé", "Ingénierie", "Arts", "Sciences"];

    useEffect(() => {
        // Debounce search could be added here
        const fetch = async () => {
            setIsLoading(true);
            try {
                const data = await searchPrograms(query, selectedCategory === "Tout" ? undefined : selectedCategory);
                setResults(data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [query, selectedCategory]);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-6 pb-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <Link href="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                            MonProchainPas
                        </Link>
                        
                        <div className="relative w-full max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input 
                                className="w-full pl-12 pr-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                placeholder="Rechercher une formation..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    (selectedCategory === cat || (cat === "Tout" && !selectedCategory))
                                    ? "bg-blue-600 text-white" 
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse" />
                         ))}
                    </div>
                ) : (
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {results.map((prog) => (
                            <motion.div 
                                key={prog.id}
                                layout
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }}
                                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-lg transition-shadow"
                            >
                                <div className="flex items-start justify-between mb-4">
                                     <div className="flex items-center gap-3">
                                         <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl">
                                             🏫 {/* Placeholder for logo */}
                                         </div>
                                         <div>
                                             <h4 className="font-bold text-sm text-slate-800 dark:text-white line-clamp-1">{prog.university.name}</h4>
                                             <div className="flex items-center gap-1 text-xs text-slate-500">
                                                 <MapPin size={12} />
                                                 {prog.university.location || "Antananarivo"}
                                             </div>
                                         </div>
                                     </div>
                                     <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
                                         {prog.category}
                                     </span>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">{prog.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4">{prog.description}</p>

                                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={14} />
                                        {prog.duration}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <GraduationCap size={14} />
                                        {prog.degree}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                     </div>
                )}
                
                {!isLoading && results.length === 0 && (
                     <div className="text-center py-20">
                         <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Aucun résultat</h3>
                         <p className="text-slate-500">Essayez d'autres mots-clés ou changez de catégorie.</p>
                     </div>
                )}
            </div>
        </main>
    );
}
