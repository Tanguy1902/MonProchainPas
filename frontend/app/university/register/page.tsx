
"use client";

import { useState } from "react";
import { Button } from "@/components/UI/Button";
import { useRouter } from "next/navigation";
import { registerUniversity } from "@/lib/api";
import { Building2, ArrowLeft, Loader2, CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function UniversityRegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        description: "",
        location: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            await registerUniversity(formData);
            setSuccess(true);
        } catch (err) {
            console.error(err);
            setError("Erreur lors de l'inscription. Vérifiez les champs.");
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <main className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
                <div className="text-center max-w-md">
                     <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                        <CheckCircle size={40} />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Inscription Reçue !</h1>
                    <p className="text-slate-600 mb-8">
                        Votre demande d'inscription a été transmise à l'administrateur. 
                        Vous recevrez un email de confirmation une fois votre compte validé.
                    </p>
                    <Link href="/">
                        <Button className="w-full py-4 text-lg">Retour à l'accueil</Button>
                    </Link>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 py-12">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8"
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
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Inscription Université</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Rejoignez le réseau MonProchainPas</p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nom de l'établissement</label>
                        <input 
                            required 
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Université de..."
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email professionnel</label>
                        <input 
                            type="email" 
                            required 
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="contact@univ.mg"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Mot de passe</label>
                        <input 
                            type="password" 
                            required 
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Localisation</label>
                        <input 
                            required 
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Ville, Adresse"
                            value={formData.location}
                            onChange={(e) => setFormData({...formData, location: e.target.value})}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                        <textarea 
                            required 
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                            placeholder="Présentez votre établissement en quelques lignes..."
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        />
                    </div>

                    {error && (
                        <div className="md:col-span-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium text-center">
                            {error}
                        </div>
                    )}

                    <div className="md:col-span-2 pt-4">
                        <Button type="submit" className="w-full py-6 text-lg rounded-xl" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : "Soumettre la demande"}
                        </Button>
                    </div>
                </form>
            </motion.div>
        </main>
    )
}
