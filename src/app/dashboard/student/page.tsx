"use client";

import Link from "next/link";
import {
    BookOpen,
    CheckCircle2,
    Clock,
    Crown,
    FileText,
    ArrowRight,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import { useEffect, useState } from "react";

export default function StudentDashboardPage() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const { data: session, isPending } = authClient.useSession();
    const [totalApplied, setTotalApplied] = useState(0);
    const [accepted, setAccepted] = useState(0);
    const [pending, setPending] = useState(0);
    const [statsLoading, setStatsLoading] = useState(true);
    const [hoveredAction, setHoveredAction] = useState<string | null>(null);

    useEffect(() => {
        const fetchApplicationStats = async () => {
            try {
                const { data } = await authClient.token();
                const token = data?.token;

                if (!token) return;

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/student/applications`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.msg || "Failed to fetch applications.");
                }

                const applications = result.applications || [];

                setTotalApplied(applications.length);

                setAccepted(
                    applications.filter(
                        (application: { status: string }) =>
                            application.status === "accepted"
                    ).length
                );

                setPending(
                    applications.filter(
                        (application: { status: string }) =>
                            application.status === "pending"
                    ).length
                );
            } catch (error) {
                console.error("Application stats error:", error);
            } finally {
                setStatsLoading(false);
            }
        };

        fetchApplicationStats();
    }, []);

    const user = session?.user as
        | { name?: string | null; plan?: string | null }
        | undefined;

    const currentPlan = (user?.plan || "free").toUpperCase();

    const stats = [
        {
            label: "Total Applied",
            value: statsLoading ? "..." : String(totalApplied),
            subtext: "Tuition posts applied for",
            icon: FileText,
        },
        {
            label: "Accepted",
            value: statsLoading ? "..." : String(accepted),
            subtext: "Approved by tutors",
            icon: CheckCircle2,
        },
        {
            label: "Pending",
            value: statsLoading ? "..." : String(pending),
            subtext: "Awaiting tutor response",
            icon: Clock,
        },
        {
            label: "Current Plan",
            value: currentPlan,
            subtext:
                currentPlan === "PRO"
                    ? "Priority features active"
                    : "Upgrade for extra perks",
            icon: Crown,
        },
    ];

    return (
        <div
            style={{ color: isDark ? "#f8fafc" : "#0f172a" }}
            className="space-y-6 transition-colors"
        >
            {/* Top Welcome Banner */}
            <div
                style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                }}
                className="border rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-colors"
            >
                <div>
                    <h1
                        style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                        className="text-xl sm:text-2xl font-bold tracking-tight"
                    >
                        {isPending
                            ? "Welcome back..."
                            : `Welcome back, ${user?.name || "Student"}`}
                    </h1>
                    <p
                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                        className="mt-1 text-sm"
                    >
                        Track your tuition applications, approval status, and learning plan.
                    </p>
                </div>

                <Link
                    href="/tuitions"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition shrink-0"
                >
                    <BookOpen className="w-4 h-4" />
                    <span>Browse Tuitions</span>
                </Link>
            </div>

            {/* 4 Required Overview Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {stats.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={item.label}
                            style={{
                                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                            }}
                            className="border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
                        >
                            <div className="flex items-center justify-between">
                                <span
                                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                                    className="text-xs font-semibold uppercase tracking-wider"
                                >
                                    {item.label}
                                </span>
                                <div
                                    style={{
                                        backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                        borderColor: isDark ? "#0369a1" : "#e0f2fe",
                                        color: isDark ? "#38bdf8" : "#0284C7",
                                    }}
                                    className="w-9 h-9 rounded-xl flex items-center justify-center border"
                                >
                                    <Icon className="w-4 h-4" />
                                </div>
                            </div>

                            <div>
                                <p
                                    style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                    className="text-2xl font-bold"
                                >
                                    {item.value}
                                </p>
                                <p
                                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                                    className="mt-1 text-xs"
                                >
                                    {item.subtext}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Quick Navigation / Next Steps */}
            <div
                style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                }}
                className="border rounded-2xl p-5 sm:p-6 space-y-4 transition-colors"
            >
                <div className="flex items-center justify-between">
                    <h2
                        style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                        className="text-base font-bold"
                    >
                        Quick Actions
                    </h2>
                    <span
                        style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                        className="text-xs"
                    >
                        Student Tools
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Link
                        href="/dashboard/student/my-applications"
                        onMouseEnter={() => setHoveredAction("apps")}
                        onMouseLeave={() => setHoveredAction(null)}
                        style={{
                            backgroundColor:
                                hoveredAction === "apps"
                                    ? isDark
                                        ? "#1e293b"
                                        : "#f0f9ff"
                                    : isDark
                                        ? "#1e293b"
                                        : "#f8fafc",
                            borderColor:
                                hoveredAction === "apps"
                                    ? isDark
                                        ? "#0284c7"
                                        : "#7dd3fc"
                                    : isDark
                                        ? "#334155"
                                        : "#e2e8f0",
                        }}
                        className="group p-4 rounded-xl border transition flex items-center justify-between"
                    >
                        <div>
                            <p
                                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                className="text-sm font-semibold"
                            >
                                My Applications
                            </p>
                            <p
                                style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                                className="text-xs mt-0.5"
                            >
                                View applied tuitions or cancel pending requests
                            </p>
                        </div>
                        <ArrowRight
                            style={{
                                color:
                                    hoveredAction === "apps"
                                        ? isDark
                                            ? "#38bdf8"
                                            : "#0284C7"
                                        : isDark
                                            ? "#94a3b8"
                                            : "#94a3b8",
                            }}
                            className="w-4 h-4 transition"
                        />
                    </Link>

                    <Link
                        href="/pricing"
                        onMouseEnter={() => setHoveredAction("pricing")}
                        onMouseLeave={() => setHoveredAction(null)}
                        style={{
                            backgroundColor:
                                hoveredAction === "pricing"
                                    ? isDark
                                        ? "#1e293b"
                                        : "#f0f9ff"
                                    : isDark
                                        ? "#1e293b"
                                        : "#f8fafc",
                            borderColor:
                                hoveredAction === "pricing"
                                    ? isDark
                                        ? "#0284c7"
                                        : "#7dd3fc"
                                    : isDark
                                        ? "#334155"
                                        : "#e2e8f0",
                        }}
                        className="group p-4 rounded-xl border transition flex items-center justify-between"
                    >
                        <div>
                            <p
                                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                className="text-sm font-semibold"
                            >
                                Upgrade to Pro
                            </p>
                            <p
                                style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                                className="text-xs mt-0.5"
                            >
                                Explore Pro benefits and subscription options
                            </p>
                        </div>
                        <ArrowRight
                            style={{
                                color:
                                    hoveredAction === "pricing"
                                        ? isDark
                                            ? "#38bdf8"
                                            : "#0284C7"
                                        : isDark
                                            ? "#94a3b8"
                                            : "#94a3b8",
                            }}
                            className="w-4 h-4 transition"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
}