
"use client";

import { useState } from "react";
import { Button } from "@/components/UI/Button";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/api";
import { ShieldAlert, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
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
            const res = await adminLogin({ email, password });
            sessionStorage.setItem("adminId", res.admin_id.toString());
            router.push("/admin/dashboard");
        } catch (err) {
            console.error(err);
            setError("Accès refusé.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-slate-900 text-white">
            <div className="w-full max-w-sm p-8 bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <ShieldAlert size={48} className="text-red-500 mb-4" />
                    <h1 className="text-xl font-bold">Admin Platform</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 focus:border-red-500 outline-none transition-colors"
                        placeholder="admin@monprochainpas.mg"
                    />
                    <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 focus:border-red-500 outline-none transition-colors"
                        placeholder="••••••••"
                    />

                    {error && <div className="text-red-400 text-sm text-center">{error}</div>}

                    <Button type="submit" variant="destructive" className="w-full py-4 text-base" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : "Connexion Admin"}
                    </Button>
                </form>
            </div>
        </main>
    )
}
