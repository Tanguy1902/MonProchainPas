
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAdminStats, getAdminUniversities, approveUniversity, rejectUniversity } from "@/lib/api";
import { Button } from "@/components/UI/Button";
import { Building2, CheckCircle, XCircle, Users, Layers, Activity } from "lucide-react";

export default function AdminDashboard() {
    const router = useRouter();
    const [stats, setStats] = useState<any>(null);
    const [univs, setUnivs] = useState<any[]>([]);
    
    useEffect(() => {
        const checkAuth = async () => {
             const id = sessionStorage.getItem("adminId");
             if (!id) router.push("/admin/login");
        };
        checkAuth();
        fetchData();
    }, [router]);

    const fetchData = async () => {
        try {
            const [s, u] = await Promise.all([getAdminStats(), getAdminUniversities()]);
            setStats(s);
            setUnivs(u);
        } catch (e) {
            console.error(e);
        }
    };

    const handleApprove = async (id: number) => {
        if (!confirm("Valider cette université ?")) return;
        await approveUniversity(id);
        fetchData();
    };

    const handleReject = async (id: number) => {
         if (!confirm("Rejeter cette demande ?")) return;
        await rejectUniversity(id);
        fetchData();
    };

    if (!stats) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Chargement...</div>;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-8">
            <header className="max-w-7xl mx-auto mb-12 flex justify-between items-center">
                <div>
                     <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin Dashboard</h1>
                     <p className="text-slate-500">Supervision de la plateforme</p>
                </div>
                <Button variant="ghost" onClick={() => {sessionStorage.clear(); router.push("/")}}>Déconnexion</Button>
            </header>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                 <StatCard icon={<Building2 />} label="Universités" value={stats.total_universities} color="blue" />
                 <StatCard icon={<Activity />} label="En attente" value={stats.pending_universities} color="yellow" />
                 <StatCard icon={<Layers />} label="Programmes" value={stats.total_programs} color="purple" />
            </div>

            <div className="max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                    <h2 className="text-xl font-bold">Inscriptions Universitaires</h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-sm uppercase">
                            <tr>
                                <th className="p-6 font-medium">Nom</th>
                                <th className="p-6 font-medium">Email</th>
                                <th className="p-6 font-medium">Statut</th>
                                <th className="p-6 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {univs.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                    <td className="p-6 font-medium text-slate-900 dark:text-white">
                                        {u.name}
                                        <div className="text-xs font-normal text-slate-400 mt-1 line-clamp-1">{u.description}</div>
                                    </td>
                                    <td className="p-6 text-slate-600 dark:text-slate-400">{u.email}</td>
                                    <td className="p-6">
                                        <StatusBadge status={u.status} />
                                    </td>
                                    <td className="p-6 text-right space-x-2">
                                        {u.status === "pending" && (
                                            <>
                                                <button onClick={() => handleApprove(u.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg" title="Valider">
                                                    <CheckCircle size={20} />
                                                </button>
                                                <button onClick={() => handleReject(u.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Rejeter">
                                                    <XCircle size={20} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, color }: any) {
    const colors: any = {
        blue: "bg-blue-100 text-blue-600",
        yellow: "bg-yellow-100 text-yellow-600",
        purple: "bg-purple-100 text-purple-600"
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colors[color]}`}>
                {icon}
            </div>
            <div>
                <div className="text-3xl font-black text-slate-900 dark:text-white">{value}</div>
                <div className="text-sm font-medium text-slate-500 uppercase">{label}</div>
            </div>
        </div>
    )
}

function StatusBadge({ status }: { status: string }) {
    if (status === "approved") return <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Approuvé</span>;
    if (status === "rejected") return <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">Rejeté</span>;
    return <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">En attente</span>;
}
