
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/UI/Button";
import { LayoutDashboard, BookOpen, LogOut, Building2, User } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [universityId, setUniversityId] = useState<string | null>(null);

    useEffect(() => {
        const id = sessionStorage.getItem("universityId");
        if (!id) {
            router.push("/university/login");
        } else {
            setUniversityId(id);
        }
    }, [router]);

    const handleLogout = () => {
        sessionStorage.removeItem("universityId");
        router.push("/");
    };

    if (!universityId) return null; // Or loading spinner

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed inset-y-0 z-20">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <Building2 size={18} />
                    </div>
                    <span className="font-bold text-slate-800 dark:text-white">Admin Univ</span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <SidebarItem icon={<LayoutDashboard size={20}/>} label="Vue d'ensemble" href="/dashboard" active={pathname === "/dashboard"} />
                    {/* <SidebarItem icon={<BookOpen size={20}/>} label="Mes Programmes" href="/dashboard/programs" active={pathname.startsWith("/dashboard/programs")} /> */}
                    {/* <SidebarItem icon={<User size={20}/>} label="Mon Profil" href="/dashboard/profile" active={pathname === "/dashboard/profile"} /> */}
                </nav>

                <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                    >
                        <LogOut size={20} />
                        Déconnexion
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                {children}
            </main>
        </div>
    );
}

function SidebarItem({ icon, label, href, active }: { icon: React.ReactNode, label: string, href: string, active: boolean }) {
    return (
        <Link href={href}>
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active 
                ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
            }`}>
                {icon}
                {label}
            </div>
        </Link>
    )
}
