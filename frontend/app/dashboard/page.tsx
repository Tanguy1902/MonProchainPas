
"use client";

import { useEffect, useState } from "react";
import { getPrograms, createProgram, deleteProgram, Program, getUniversityStats } from "@/lib/api";
import { Button } from "@/components/UI/Button";
import { Plus, Trash2, Search, BookOpen, Clock, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
    const [programs, setPrograms] = useState<Program[]>([]);
    const [stats, setStats] = useState<{ impressions: number, clicks: number }>({ impressions: 0, clicks: 0 });
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    
    // Form state
    const [newName, setNewName] = useState("");
    const [newCategory, setNewCategory] = useState("Informatique");
    const [newDescription, setNewDescription] = useState("");

    const universityId = typeof window !== 'undefined' ? Number(sessionStorage.getItem("universityId")) : 0;

    const fetchData = async () => {
        if (!universityId) return;
        try {
            const [progData, statsData] = await Promise.all([
                getPrograms(universityId),
                getUniversityStats(universityId)
            ]);
            setPrograms(progData);
            setStats(statsData);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [universityId]);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!universityId) return;
        
        try {
            await createProgram(universityId, {
                name: newName,
                category: newCategory,
                description: newDescription,
                duration: "3 ans", // Default or add field
                degree: "Licence" // Default or add field
            });
            await fetchData(); // Refresh list
            setIsAdding(false);
            setNewName("");
            setNewDescription("");
        } catch (error) {
            alert("Erreur lors de l'ajout");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Voulez-vous vraiment supprimer ce programme ?")) return;
        try {
            await deleteProgram(universityId, id);
            setPrograms(programs.filter(p => p.id !== id));
        } catch (error) {
            alert("Erreur lors de la suppression");
        }
    };

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Mes Programmes</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Gérez l'offre de formation de votre établissement.</p>
                </div>
                <Button onClick={() => setIsAdding(!isAdding)} className="rounded-xl px-6">
                    <Plus size={20} className="mr-2" />
                    Ajouter un programme
                </Button>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                        <Search size={24} />
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-800 dark:text-white">{stats.impressions}</div>
                        <div className="text-sm font-medium text-slate-500">Apparitions (Impressions)</div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-800 dark:text-white">{stats.clicks}</div>
                        <div className="text-sm font-medium text-slate-500">Visites (Clics)</div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isAdding && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm overflow-hidden"
                    >
                        <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Nouveau Programme</h3>
                        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nom de la formation</label>
                                <input 
                                    required 
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Ex: Licence Informatique"
                                    value={newName}
                                    onChange={e => setNewName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Catégorie (IA)</label>
                                <select 
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                                    value={newCategory}
                                    onChange={e => setNewCategory(e.target.value)}
                                >
                                    <option value="Informatique">Informatique</option>
                                    <option value="Droit">Droit</option>
                                    <option value="Santé">Santé</option>
                                    <option value="Commerce">Commerce</option>
                                    <option value="Ingénierie">Ingénierie</option>
                                    <option value="Arts">Arts</option>
                                    {/* Add more categories consistent with ML model */}
                                </select>
                            </div>
                            <div className="col-span-1 md:col-span-2 space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description courte</label>
                                <textarea 
                                    required
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px]"
                                    placeholder="Description attractive pour les étudiants..."
                                    value={newDescription}
                                    onChange={e => setNewDescription(e.target.value)}
                                />
                            </div>
                            <div className="col-span-1 md:col-span-2 flex justify-end gap-3 pt-2">
                                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Annuler</Button>
                                <Button type="submit">Enregistrer</Button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    [...Array(3)].map((_, i) => (
                        <div key={i} className="h-48 bg-slate-100 dark:bg-slate-800/50 rounded-2xl animate-pulse" />
                    ))
                ) : programs.length === 0 ? (
                    <div className="col-span-3 text-center py-12 text-slate-500">
                        Aucun programme pour l'instant. Ajoutez-en un !
                    </div>
                ) : (
                    programs.map((program) => (
                        <motion.div 
                            key={program.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group relative"
                        >
                             <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => handleDelete(program.id)}
                                    className="p-2 text-slate-400 hover:text-red-500 bg-slate-50 dark:bg-slate-800 rounded-lg"
                                    title="Supprimer"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                                    <BookOpen size={24} />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-md">
                                    {program.category}
                                </span>
                            </div>
                            
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">{program.name}</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                                {program.description}
                            </p>
                            
                            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium border-t border-slate-100 dark:border-slate-800 pt-4">
                                <div className="flex items-center gap-1">
                                    <Clock size={14} />
                                    <span>{program.duration || "Non spécifié"}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <GraduationCap size={14} />
                                    <span>{program.degree || "Non spécifié"}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
