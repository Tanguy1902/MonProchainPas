
"use client";

import { useState } from "react";
import { Button } from "@/components/UI/Button";
import { useRouter } from "next/navigation";
import ky from "ky";
import { Building2, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function UniversityLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const res = await ky.post("http://localhost:8000/university/login", {
                json: { email, password }
            }).json<{ university_id: number }>();

            // Store session (simple implementation)
            sessionStorage.setItem("universityId", res.university_id.toString());
            
            // Redirect to dashboard
            router.push("/dashboard"); 
        } catch (err) {
            console.error(err);
            setError("Email ou mot de passe incorrect.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8"
            >
                <Link href="/">
                    <Button variant="ghost" size="sm" className="mb-6 -ml-2 text-slate-500 hover:text-slate-800 dark:text-slate-400">
                        <ArrowLeft size={16} className="mr-2" /> Retour
                    </Button>
                </Link>

                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                        <Building2 size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Espace Université</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Connectez-vous pour gérer vos filières</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email professionnel</label>
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            placeholder="admin@univ-tana.mg"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Mot de passe</label>
                        <input 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium text-center">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full py-6 text-lg rounded-xl" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : "Se connecter"}
                    </Button>
                </form>
                
                <div className="mt-6 text-center text-sm text-slate-500">
                    Pas encore inscrit ? <span className="text-blue-600 cursor-pointer hover:underline">Contactez le support</span>
                </div>
            </motion.div>
        </main>
    )
}
