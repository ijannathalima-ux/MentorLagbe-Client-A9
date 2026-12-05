"use client";

import { ReactNode, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    FileText,
    PlusCircle,
    ShieldCheck,
    User,
    LogOut,
    GraduationCap,
    Users,
    Moon,
    Sun,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { theme, toggleTheme } = useTheme();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user as
        | { name?: string | null; email?: string | null; role?: string | null }
        | undefined;
    const role = user?.role || "student";

    useEffect(() => {
        if (!isPending && !session?.user) {
            router.replace("/sign-in");
        }
    }, [session, isPending, router]);

    if (isPending) {
        return (
            <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-600 dark:text-slate-400">
                Loading workspace...
            </div>
        );
    }

    if (!session?.user) {
        return null;
    }

    const handleSignOut = async () => {
        await authClient.signOut();
        router.replace("/sign-in");
    };

    const navItems =
        role === "student"
            ? [
                { label: "Overview", href: "/dashboard/student", icon: LayoutDashboard },
                { label: "My Applications", href: "/dashboard/student/my-applications", icon: FileText },
                { label: "Browse Tuitions", href: "/tuitions", icon: BookOpen },
            ]
            : role === "tutor"
                ? [
                    { label: "Overview", href: "/dashboard/tutor", icon: LayoutDashboard },
                    { label: "Post a Tuition", href: "/dashboard/tutor/post-tuitions", icon: PlusCircle },
                    { label: "My Tuitions", href: "/dashboard/tutor/my-tuitions", icon: BookOpen },
                    { label: "Applicants", href: "/dashboard/tutor/applicants", icon: Users },
                    { label: "Browse Tuitions", href: "/tuitions", icon: BookOpen },
                ]
                : [
                    { label: "Overview", href: "/dashboard/admin", icon: ShieldCheck },
                    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
                    { label: "Manage Tuitions", href: "/dashboard/admin/tuitions", icon: BookOpen },
                    { label: "Browse Tuitions", href: "/tuitions", icon: BookOpen },
                ];

    const initials = (user?.name || "U")
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row transition-colors">
            {/* Left Sidebar */}
            <aside className="w-full lg:w-64 lg:h-screen lg:sticky lg:top-0 shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col transition-colors">
                <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Brand Header */}
                    <div className="h-16 px-5 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0284C7] text-white flex items-center justify-center shadow-xs">
                            <GraduationCap className="w-4 h-4" />
                        </div>
                        <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                            Mentor<span className="text-[#0284C7] dark:text-sky-400">Lagbe</span>
                        </span>
                    </div>

                    {/* User Summary */}
                    <div className="p-4 border-b border-slate-200/70 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-950 text-[#0369A1] dark:text-sky-300 font-bold text-sm flex items-center justify-center border border-sky-200 dark:border-sky-800 shrink-0">
                            {initials}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                {user?.name || "User"}
                            </p>
                            <span className="inline-block mt-1 px-2 py-0.5 text-[11px] font-medium rounded-full bg-sky-50 dark:bg-sky-950/80 text-[#0284C7] dark:text-sky-300 border border-sky-200/80 dark:border-sky-800 capitalize">
                                {role}
                            </span>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="px-3 pt-5 pb-2 flex-1 min-h-0 overflow-y-auto">
                        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Navigation
                        </p>
                        <nav className="space-y-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const cleanHref = item.href.split("#")[0];
                                const isActive = pathname === cleanHref && !item.href.includes("#");

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${isActive
                                            ? "bg-[#0284C7] text-white shadow-xs"
                                            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                                            }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}

                            <Link
                                href="/dashboard/profile"
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${pathname === "/dashboard/profile"
                                    ? "bg-[#0284C7] text-white shadow-xs"
                                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                                    }`}
                            >
                                <User className="w-4 h-4 shrink-0" />
                                <span>Profile</span>
                            </Link>
                        </nav>
                    </div>
                </div>

                {/* Bottom Sign Out */}
                <div className="p-3 border-t border-slate-200/80 dark:border-slate-800 shrink-0">
                    <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Right Main Content */}
            <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
                {/* Top Bar */}
                <header className="h-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 sticky top-0 z-10 transition-colors">
                    <h2 className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 capitalize">
                        {role} Dashboard
                    </h2>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
                            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-4 h-4" />
                            ) : (
                                <Moon className="w-4 h-4" />
                            )}
                        </button>

                        <div className="flex items-center gap-2.5">
                            <span className="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-200">
                                {user?.name || "User"}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950 text-[#0369A1] dark:text-sky-300 font-bold text-xs flex items-center justify-center border border-sky-200 dark:border-sky-800">
                                {initials}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="p-5 sm:p-7 flex-1">{children}</main>
            </div>
        </div>
    );
}