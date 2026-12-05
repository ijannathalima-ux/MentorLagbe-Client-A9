"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Calculator,
    Atom,
    Code2,
    Languages,
    ArrowUpRight,
    Star,
    Quote,
} from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";

const TOP_SUBJECTS = [
    {
        name: "Mathematics",
        slug: "Mathematics",
        batches: "24+ Active Batches",
        focus: "SSC, HSC, Algebra, Calculus & Olympiad",
        icon: Calculator,
        isTeal: false,
    },
    {
        name: "Physics",
        slug: "Physics",
        batches: "18+ Active Batches",
        focus: "Mechanics, Electromagnetism & Concept Labs",
        icon: Atom,
        isTeal: true,
    },
    {
        name: "Programming",
        slug: "Programming",
        batches: "20+ Active Batches",
        focus: "JavaScript, TypeScript, React, Next.js & Problem Solving",
        icon: Code2,
        isTeal: false,
    },
    {
        name: "IELTS & English",
        slug: "IELTS",
        batches: "15+ Active Batches",
        focus: "Speaking Mock, Writing Task 1 & 2, Reading & Listening",
        icon: Languages,
        isTeal: true,
    },
];

const PLATFORM_STATS = [
    { label: "Verified Mentors", value: "180+" },
    { label: "Approved Tuitions", value: "120+" },
    { label: "Active Learners", value: "650+" },
    { label: "Avg. Tutor Rating", value: "4.9 / 5" },
];

const TESTIMONIALS = [
    {
        name: "Nadia Rahman",
        role: "HSC Science Student",
        quote:
            "Finding a structured Physics and Math batch with clear schedules was effortless. My application status updated right on my dashboard.",
        rating: 5,
    },
    {
        name: "Tanvir Ahmed",
        role: "Programming Mentor (Tutor Pro)",
        quote:
            "Managing student applications is clean and organized. Upgrading to Tutor Pro let me run more active coding batches smoothly.",
        rating: 5,
    },
    {
        name: "Mahmudul Hasan",
        role: "IELTS Aspirant (Student Pro)",
        quote:
            "Filtering Online batches by subject and monthly fee saved me so much time. The whole booking flow feels focused and reliable.",
        rating: 5,
    },
];

export default function SubjectsAndTestimonials() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const [hoveredSubject, setHoveredSubject] = useState<string | null>(null);

    return (
        <section
            style={{
                backgroundColor: isDark ? "#020617" : "#ffffff",
                color: isDark ? "#f8fafc" : "#0F172A",
                borderTopColor: isDark ? "#1e293b" : "#e2e8f0",
            }}
            className="mentor-subjects border-t py-16 lg:py-20 transition-colors"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Part 1: Top Subjects */}
                <div>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <span
                                style={{
                                    backgroundColor: isDark ? "#082f49" : "#E0F7FF",
                                    color: isDark ? "#7dd3fc" : "#0369A1",
                                }}
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                            >
                                Popular Categories
                            </span>

                            <h2
                                style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                className="text-2xl sm:text-3xl font-bold mt-2"
                            >
                                Explore Top Subjects &amp; Mentorship Tracks
                            </h2>
                        </div>

                        <Link
                            href="/tuitions"
                            style={{
                                backgroundColor: isDark ? "#0f172a" : "#F4F8FA",
                                color: isDark ? "#38bdf8" : "#0369A1",
                                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition self-start sm:self-auto hover:border-sky-500"
                        >
                            <span>All Subjects</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {TOP_SUBJECTS.map((subject) => {
                            const IconComponent = subject.icon;
                            const isHovered = hoveredSubject === subject.name;

                            return (
                                <Link
                                    key={subject.name}
                                    href={`/tuitions?subject=${encodeURIComponent(subject.slug)}`}
                                    onMouseEnter={() => setHoveredSubject(subject.name)}
                                    onMouseLeave={() => setHoveredSubject(null)}
                                    style={{
                                        backgroundColor: isDark
                                            ? isHovered
                                                ? "#1e293b"
                                                : "#0f172a"
                                            : isHovered
                                                ? "#ffffff"
                                                : "#F4F8FA",
                                        borderColor: isHovered
                                            ? "#0284C7"
                                            : isDark
                                                ? "#1e293b"
                                                : "#e2e8f0",
                                    }}
                                    className="group h-full flex flex-col justify-between rounded-2xl border p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div
                                                style={{
                                                    backgroundColor: subject.isTeal
                                                        ? isDark
                                                            ? "#042f2e"
                                                            : "#f0fdfa"
                                                        : isDark
                                                            ? "#082f49"
                                                            : "#E0F7FF",
                                                    color: subject.isTeal
                                                        ? isDark
                                                            ? "#2dd4bf"
                                                            : "#0D9488"
                                                        : isDark
                                                            ? "#38bdf8"
                                                            : "#0284C7",
                                                }}
                                                className="w-11 h-11 rounded-xl flex items-center justify-center"
                                            >
                                                <IconComponent className="w-5 h-5" />
                                            </div>

                                            <span
                                                style={{
                                                    backgroundColor: subject.isTeal
                                                        ? isDark
                                                            ? "#042f2e"
                                                            : "#f0fdfa"
                                                        : isDark
                                                            ? "#082f49"
                                                            : "#E0F7FF",
                                                    color: subject.isTeal
                                                        ? isDark
                                                            ? "#5eead4"
                                                            : "#0D9488"
                                                        : isDark
                                                            ? "#7dd3fc"
                                                            : "#0369A1",
                                                }}
                                                className="px-2.5 py-1 rounded-full text-xs font-semibold"
                                            >
                                                {subject.batches}
                                            </span>
                                        </div>

                                        <h3
                                            style={{
                                                color: isHovered
                                                    ? isDark
                                                        ? "#38bdf8"
                                                        : "#0284C7"
                                                    : isDark
                                                        ? "#ffffff"
                                                        : "#0F172A",
                                            }}
                                            className="text-lg font-bold transition"
                                        >
                                            {subject.name}
                                        </h3>

                                        <p
                                            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                            className="text-sm mt-1.5 leading-relaxed"
                                        >
                                            {subject.focus}
                                        </p>
                                    </div>

                                    <div
                                        style={{
                                            borderTopColor: isDark ? "#1e293b" : "#e2e8f0",
                                            color: isDark ? "#38bdf8" : "#0369A1",
                                        }}
                                        className="mt-5 pt-3 border-t flex items-center justify-between text-xs font-semibold"
                                    >
                                        <span>Browse Batches</span>
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Part 2: Platform Statistics Bar */}
                <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {PLATFORM_STATS.map((stat) => (
                        <div
                            key={stat.label}
                            style={{
                                backgroundColor: isDark ? "#0f172a" : "#F4F8FA",
                                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                            }}
                            className="rounded-2xl border p-5 text-center transition-colors"
                        >
                            <p
                                style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                                className="text-2xl sm:text-3xl font-extrabold"
                            >
                                {stat.value}
                            </p>
                            <p
                                style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                className="text-xs sm:text-sm font-medium mt-1"
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Part 3: Testimonials */}
                <div className="mt-16">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span
                            style={{
                                backgroundColor: isDark ? "#042f2e" : "#f0fdfa",
                                color: isDark ? "#5eead4" : "#0D9488",
                            }}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                        >
                            Community Feedback
                        </span>

                        <h2
                            style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                            className="text-2xl sm:text-3xl font-bold mt-2"
                        >
                            Trusted by Students &amp; Mentors
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {TESTIMONIALS.map((item) => (
                            <div
                                key={item.name}
                                style={{
                                    backgroundColor: isDark ? "#0f172a" : "#F4F8FA",
                                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                                }}
                                className="h-full flex flex-col justify-between rounded-2xl border p-6 shadow-2xs transition-colors"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-1 text-amber-400">
                                            {Array.from({ length: item.rating }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className="w-4 h-4 fill-amber-400 text-amber-400"
                                                />
                                            ))}
                                        </div>
                                        <Quote
                                            style={{ color: isDark ? "#334155" : "#cbd5e1" }}
                                            className="w-5 h-5"
                                        />
                                    </div>

                                    <p
                                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                        className="text-sm leading-relaxed"
                                    >
                                        &ldquo;{item.quote}&rdquo;
                                    </p>
                                </div>

                                <div
                                    style={{ borderTopColor: isDark ? "#1e293b" : "#e2e8f0" }}
                                    className="mt-6 pt-4 border-t"
                                >
                                    <p
                                        style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                                        className="text-sm font-bold"
                                    >
                                        {item.name}
                                    </p>
                                    <p
                                        style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                                        className="text-xs mt-0.5"
                                    >
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}