"use client";

import { useState } from "react";
import {
    Search,
    FileText,
    CheckCircle2,
    Sparkles,
    BookPlus,
    ShieldCheck,
    Users,
    BadgeDollarSign,
} from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";

type FlowRole = "student" | "tutor";

const STUDENT_STEPS = [
    {
        step: "01",
        title: "Browse & Filter Tuitions",
        desc: "Search approved batches by subject, class level, monthly budget, and Online or Offline mode.",
        icon: Search,
    },
    {
        step: "02",
        title: "Review Tutor & Schedule",
        desc: "Inspect tuition details, weekly class days, mentor profile, and learning format before applying.",
        icon: FileText,
    },
    {
        step: "03",
        title: "Submit Application",
        desc: "Apply in seconds with your preferred schedule and learning note, then track status in real time.",
        icon: CheckCircle2,
    },
    {
        step: "04",
        title: "Upgrade to Student Pro",
        desc: "Unlock priority application highlighting and unlimited tuition bookmarks with Stripe ($10).",
        icon: Sparkles,
    },
];

const TUTOR_STEPS = [
    {
        step: "01",
        title: "Publish a Tuition Batch",
        desc: "Create a structured listing with subject, class level, monthly fee, and an ImgBB cover banner.",
        icon: BookPlus,
    },
    {
        step: "02",
        title: "Admin Quality Approval",
        desc: "Platform moderators verify your listing so students discover trusted, approved batches.",
        icon: ShieldCheck,
    },
    {
        step: "03",
        title: "Accept or Reject Applicants",
        desc: "Review incoming student requests, notes, and preferred schedules directly from your dashboard.",
        icon: Users,
    },
    {
        step: "04",
        title: "Scale with Tutor Pro",
        desc: "Post unlimited active tuition batches beyond the 2-post free limit via Stripe ($15).",
        icon: BadgeDollarSign,
    },
];

export default function HowItWorks() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const [activeRole, setActiveRole] = useState<FlowRole>("student");

    const steps = activeRole === "student" ? STUDENT_STEPS : TUTOR_STEPS;

    return (
        <section
            id="how-it-works"
            style={{
                backgroundColor: isDark ? "#020617" : "#F4F8FA",
                color: isDark ? "#f8fafc" : "#0F172A",
            }}
            className="mentor-how-it-works relative overflow-hidden py-16 lg:py-20 transition-colors"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto">
                    <span
                        style={{
                            backgroundColor: isDark ? "#0f172a" : "#ffffff",
                            borderColor: isDark ? "#0369a1" : "rgba(2, 132, 199, 0.2)",
                            color: isDark ? "#38bdf8" : "#0284C7",
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs font-bold uppercase tracking-wider shadow-2xs"
                    >
                        Platform Workflow
                    </span>

                    <h2
                        style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                        className="text-2xl sm:text-3xl font-bold mt-3"
                    >
                        How MentorLagbe Works
                    </h2>

                    <p
                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                        className="text-sm sm:text-base mt-2"
                    >
                        Switch between Student and Tutor workflows to see how batches are
                        published, moderated, and enrolled.
                    </p>

                    {/* Role Toggle Pill */}
                    <div
                        style={{
                            backgroundColor: isDark ? "#0f172a" : "#ffffff",
                            borderColor: isDark ? "#1e293b" : "#e2e8f0",
                        }}
                        className="mt-6 inline-flex p-1 rounded-xl border shadow-2xs"
                    >
                        <button
                            type="button"
                            onClick={() => setActiveRole("student")}
                            style={
                                activeRole === "student"
                                    ? { backgroundColor: "#0284C7", color: "#ffffff" }
                                    : {
                                        backgroundColor: "transparent",
                                        color: isDark ? "#e2e8f0" : "#475569",
                                    }
                            }
                            className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer"
                        >
                            For Students
                        </button>

                        <button
                            type="button"
                            onClick={() => setActiveRole("tutor")}
                            style={
                                activeRole === "tutor"
                                    ? { backgroundColor: "#0D9488", color: "#ffffff" }
                                    : {
                                        backgroundColor: "transparent",
                                        color: isDark ? "#e2e8f0" : "#475569",
                                    }
                            }
                            className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer"
                        >
                            For Tutors
                        </button>
                    </div>
                </div>

                {/* 4-Step Cards */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((item) => {
                        const IconComponent = item.icon;
                        const isTutor = activeRole === "tutor";

                        return (
                            <div
                                key={`${activeRole}-${item.step}`}
                                style={{
                                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                                    color: isDark ? "#f8fafc" : "#0F172A",
                                }}
                                className="group h-full flex flex-col justify-between rounded-2xl border p-6 shadow-2xs hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-5">
                                        <div
                                            style={{
                                                backgroundColor: isTutor
                                                    ? isDark
                                                        ? "#042f2e"
                                                        : "#f0fdfa"
                                                    : isDark
                                                        ? "#082f49"
                                                        : "#E0F7FF",
                                                color: isTutor
                                                    ? isDark
                                                        ? "#2dd4bf"
                                                        : "#0D9488"
                                                    : isDark
                                                        ? "#38bdf8"
                                                        : "#0284C7",
                                            }}
                                            className="w-11 h-11 rounded-xl flex items-center justify-center transition"
                                        >
                                            <IconComponent className="w-5 h-5" />
                                        </div>

                                        <span
                                            style={{ color: isDark ? "#475569" : "#cbd5e1" }}
                                            className="text-2xl font-extrabold transition"
                                        >
                                            {item.step}
                                        </span>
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
                                        {item.desc}
                                    </p>
                                </div>

                                <div
                                    style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
                                    className="mt-6 pt-3 border-t flex items-center justify-between text-xs font-semibold"
                                >
                                    <span style={{ color: isDark ? "#94a3b8" : "#64748b" }}>
                                        Step {item.step}
                                    </span>
                                    <span
                                        style={{
                                            color: isTutor
                                                ? isDark
                                                    ? "#2dd4bf"
                                                    : "#0D9488"
                                                : isDark
                                                    ? "#38bdf8"
                                                    : "#0284C7",
                                        }}
                                    >
                                        {isTutor ? "Tutor Flow" : "Student Flow"}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}