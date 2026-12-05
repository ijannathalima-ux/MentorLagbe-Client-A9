"use client";

import Link from "next/link";
import {
    GraduationCap,
    ShieldCheck,
    Users,
    BookOpen,
    CreditCard,
    CheckCircle2,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";
import HowItWorks from "@/components/home/HowItWorks";
import { useTheme } from "@/components/shared/ThemeProvider";

const STAKEHOLDER_ROLES = [
    {
        role: "For Students",
        title: "Discover & Enroll With Clarity",
        description:
            "Search verified tuition batches by subject, class level, monthly budget, and Online or Offline mode. Apply with a note and monitor acceptance in real time.",
        highlights: [
            "Filter approved batches effortlessly",
            "Real-time Pending, Accepted & Rejected tracking",
            "Student Pro ($10) for priority visibility & unlimited bookmarks",
        ],
        icon: GraduationCap,
        accent: "sky" as const,
    },
    {
        role: "For Tutors",
        title: "Showcase Batches & Manage Learners",
        description:
            "Publish structured subject batches or 1-on-1 mentorship programs with custom cover banners, review student requests, and organize active classes.",
        highlights: [
            "Post up to 2 free active tuitions right away",
            "Accept or reject student applications with ease",
            "Tutor Pro ($15) for unlimited tuition batches & Pro badge",
        ],
        icon: BookOpen,
        accent: "teal" as const,
    },
    {
        role: "For Admins",
        title: "Moderate Quality & Platform Trust",
        description:
            "Every submitted tuition listing is reviewed before going public, keeping the learning ecosystem safe, structured, and reliable for every user.",
        highlights: [
            "Approve or reject incoming tuition listings",
            "Manage user roles across Student, Tutor & Admin",
            "Track platform-wide Stripe subscription records",
        ],
        icon: ShieldCheck,
        accent: "sky" as const,
    },
];

export default function AboutPage() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    return (
        <main
            style={{
                backgroundColor: isDark ? "#020617" : "#F4F8FA",
                color: isDark ? "#f8fafc" : "#0F172A",
            }}
            className="min-h-screen transition-colors"
        >
            {/* Top Hero Header */}
            <section
                style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderBottomColor: isDark ? "#1e293b" : "#e2e8f0",
                }}
                className="relative overflow-hidden border-b py-14 lg:py-20 transition-colors"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full blur-3xl"
                    style={{
                        backgroundColor: isDark
                            ? "rgba(56, 189, 248, 0.12)"
                            : "rgba(2, 132, 199, 0.10)",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full blur-3xl"
                    style={{
                        backgroundColor: isDark
                            ? "rgba(45, 212, 191, 0.10)"
                            : "rgba(13, 148, 136, 0.10)",
                    }}
                />

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span
                        style={{
                            backgroundColor: isDark ? "#082f49" : "#E0F7FF",
                            color: isDark ? "#7dd3fc" : "#0369A1",
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    >
                        <Sparkles
                            style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                            className="w-3.5 h-3.5"
                        />
                        About MentorLagbe
                    </span>

                    <h1
                        style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                        className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 leading-tight"
                    >
                        A Smarter Way to Connect{" "}
                        <span
                            style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                        >
                            Learners &amp; Mentors
                        </span>
                    </h1>

                    <p
                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                        className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
                    >
                        MentorLagbe is a role-based EdTech tuition and mentorship platform
                        built to solve a simple challenge: helping students find verified,
                        structured academic guidance while giving qualified tutors a clean
                        space to manage their batches.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/tuitions"
                            style={{
                                backgroundColor: "#0284C7",
                                color: "#ffffff",
                            }}
                            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl hover:opacity-95 text-sm font-semibold transition shadow-xs"
                        >
                            <span>Browse Approved Tuitions</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>

                        <Link
                            href="/pricing"
                            style={{
                                backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                                color: isDark ? "#7dd3fc" : "#0369A1",
                                borderColor: isDark ? "#334155" : "#e2e8f0",
                            }}
                            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl border text-sm font-semibold transition hover:border-sky-500"
                        >
                            <span>Explore Pro Plans</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why MentorLagbe Exists */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div
                    style={{
                        backgroundColor: isDark ? "#0f172a" : "#ffffff",
                        borderColor: isDark ? "#1e293b" : "#e2e8f0",
                    }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border p-7 sm:p-10 shadow-2xs transition-colors"
                >
                    <div className="lg:col-span-7">
                        <p
                            style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                            className="text-xs font-bold uppercase tracking-wider"
                        >
                            Our Purpose
                        </p>
                        <h2
                            style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                            className="text-2xl sm:text-3xl font-bold mt-1"
                        >
                            Why We Built MentorLagbe
                        </h2>
                        <p
                            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                            className="text-sm sm:text-base mt-4 leading-relaxed"
                        >
                            Students and parents often struggle to compare tuition options by
                            subject, class level, schedule, and monthly fee—whether online or
                            offline. At the same time, skilled mentors need an organized
                            workflow to publish batches and handle student enrollments without
                            scattered messages.
                        </p>
                        <p
                            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                            className="text-sm sm:text-base mt-3 leading-relaxed"
                        >
                            MentorLagbe brings both sides together in one moderated ecosystem
                            with dedicated dashboards, transparent status updates, and
                            optional Stripe Pro memberships.
                        </p>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                        <div
                            style={{
                                backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                                borderColor: isDark ? "#334155" : "#e2e8f0",
                            }}
                            className="p-4 rounded-2xl border flex items-start gap-3.5 transition-colors"
                        >
                            <div
                                style={{
                                    backgroundColor: isDark ? "#082f49" : "#E0F7FF",
                                    color: isDark ? "#38bdf8" : "#0284C7",
                                }}
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            >
                                <Users className="w-5 h-5" />
                            </div>
                            <div>
                                <h3
                                    style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                    className="text-sm font-bold"
                                >
                                    3 Dedicated Roles
                                </h3>
                                <p
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="text-xs mt-0.5"
                                >
                                    Tailored workspaces for Students, Tutors, and Platform Admins.
                                </p>
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                                borderColor: isDark ? "#334155" : "#e2e8f0",
                            }}
                            className="p-4 rounded-2xl border flex items-start gap-3.5 transition-colors"
                        >
                            <div
                                style={{
                                    backgroundColor: isDark ? "#042f2e" : "#f0fdfa",
                                    color: isDark ? "#2dd4bf" : "#0D9488",
                                }}
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            >
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h3
                                    style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                    className="text-sm font-bold"
                                >
                                    Verified Batch Moderation
                                </h3>
                                <p
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="text-xs mt-0.5"
                                >
                                    Only Admin-approved, active tuitions appear on public
                                    listings.
                                </p>
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                                borderColor: isDark ? "#334155" : "#e2e8f0",
                            }}
                            className="p-4 rounded-2xl border flex items-start gap-3.5 transition-colors"
                        >
                            <div
                                style={{
                                    backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                    color: isDark ? "#38bdf8" : "#0369A1",
                                }}
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            >
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                                <h3
                                    style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                    className="text-sm font-bold"
                                >
                                    Stripe Pro Upgrades
                                </h3>
                                <p
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="text-xs mt-0.5"
                                >
                                    Seamless one-time upgrades for Student Pro and Tutor Pro
                                    tiers.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Role-Based Ecosystem Cards */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <p
                        style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                        className="text-xs font-bold uppercase tracking-wider"
                    >
                        Platform Ecosystem
                    </p>
                    <h2
                        style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                        className="text-2xl sm:text-3xl font-bold mt-1"
                    >
                        Designed Around Every Stakeholder
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {STAKEHOLDER_ROLES.map((item) => {
                        const IconComponent = item.icon;
                        const isTeal = item.accent === "teal";

                        return (
                            <div
                                key={item.role}
                                style={{
                                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                                }}
                                className="h-full flex flex-col justify-between rounded-2xl border p-6 sm:p-7 shadow-2xs transition-colors"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span
                                            style={{
                                                backgroundColor: isTeal
                                                    ? isDark
                                                        ? "#042f2e"
                                                        : "#f0fdfa"
                                                    : isDark
                                                        ? "#082f49"
                                                        : "#E0F7FF",
                                                color: isTeal
                                                    ? isDark
                                                        ? "#5eead4"
                                                        : "#0D9488"
                                                    : isDark
                                                        ? "#7dd3fc"
                                                        : "#0369A1",
                                            }}
                                            className="px-3 py-1 rounded-full text-xs font-semibold"
                                        >
                                            {item.role}
                                        </span>

                                        <div
                                            style={{
                                                backgroundColor: isTeal
                                                    ? isDark
                                                        ? "#042f2e"
                                                        : "#f0fdfa"
                                                    : isDark
                                                        ? "#082f49"
                                                        : "#E0F7FF",
                                                color: isTeal
                                                    ? isDark
                                                        ? "#2dd4bf"
                                                        : "#0D9488"
                                                    : isDark
                                                        ? "#38bdf8"
                                                        : "#0284C7",
                                            }}
                                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        >
                                            <IconComponent className="w-5 h-5" />
                                        </div>
                                    </div>

                                    <h3
                                        style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                        className="text-lg font-bold"
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                        className="text-sm mt-2 leading-relaxed"
                                    >
                                        {item.description}
                                    </p>
                                </div>

                                <ul
                                    style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
                                    className="mt-6 pt-4 border-t space-y-2.5 text-xs"
                                >
                                    {item.highlights.map((point) => (
                                        <li
                                            key={point}
                                            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                            className="flex items-start gap-2"
                                        >
                                            <CheckCircle2
                                                style={{
                                                    color: isTeal
                                                        ? isDark
                                                            ? "#2dd4bf"
                                                            : "#0D9488"
                                                        : isDark
                                                            ? "#38bdf8"
                                                            : "#0284C7",
                                                }}
                                                className="w-4 h-4 shrink-0 mt-0.5"
                                            />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </section>

            <HowItWorks />
        </main>
    );
}