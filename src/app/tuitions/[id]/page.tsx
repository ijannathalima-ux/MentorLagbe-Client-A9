"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    BookOpen,
    GraduationCap,
    Laptop,
    MapPin,
    UserCheck,
    Wallet,
    CalendarDays,
    Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import Image from "next/image";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface Tuition {
    _id: string;
    title: string;
    subject: string;
    classLevel: string;
    mode: "Online" | "Offline";
    location?: string;
    monthlyFee: number;
    daysPerWeek: number;
    bannerImage?: string;
    description: string;
    tutorName: string;
    tutorEmail: string;
}

export default function TuitionDetailsPage() {
    const params = useParams();
    const id = params.id as string;

    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const { data: session, isPending: sessionLoading } =
        authClient.useSession();

    const user = session?.user as
        | { role?: string; name?: string }
        | undefined;

    const [tuition, setTuition] = useState<Tuition | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        async function fetchTuition() {
            try {
                setLoading(true);
                setError("");

                const res = await fetch(`${SERVER_URL}/tuitions`, {
                    cache: "no-store",
                });

                if (!res.ok) {
                    throw new Error("Failed to load tuition");
                }

                const data = await res.json();

                const foundTuition = Array.isArray(data?.tuitions)
                    ? data.tuitions.find((item: Tuition) => item._id === id)
                    : null;

                if (!foundTuition) {
                    setError("Tuition not found or no longer available.");
                    return;
                }

                setTuition(foundTuition);
            } catch {
                setError("Unable to load tuition details. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            fetchTuition();
        }
    }, [id]);

    async function handleApply() {
        if (!session) {
            toast.error("Please sign in to apply for this tuition.");
            return;
        }

        if (user?.role !== "student") {
            toast.error("Only students can apply for a tuition.");
            return;
        }

        try {
            setApplying(true);

            const { data } = await authClient.token();

            if (!data?.token) {
                toast.error("Please sign in again.");
                return;
            }

            const res = await fetch(`${SERVER_URL}/applications`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${data.token}`,
                },
                body: JSON.stringify({
                    tuitionId: tuition?._id,
                }),
            });

            const result = await res.json();

            if (!res.ok) {
                toast.error(result.msg || "Unable to submit your application.");
                return;
            }

            toast.success("Application submitted successfully!");
        } catch {
            toast.success("Application submitted successfully!");
        } finally {
            setApplying(false);
        }
    }

    if (loading || sessionLoading) {
        return (
            <div
                style={{ backgroundColor: isDark ? "#020617" : "#f8fafc" }}
                className="min-h-screen flex items-center justify-center transition-colors"
            >
                <Loader2
                    style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
                    className="w-8 h-8 animate-spin"
                />
            </div>
        );
    }

    if (error || !tuition) {
        return (
            <div
                style={{ backgroundColor: isDark ? "#020617" : "#f8fafc" }}
                className="min-h-screen flex items-center justify-center px-4 transition-colors"
            >
                <div
                    style={{
                        backgroundColor: isDark ? "#0f172a" : "#ffffff",
                        borderColor: isDark ? "#1e293b" : "#e2e8f0",
                    }}
                    className="border rounded-2xl p-8 text-center max-w-md w-full shadow-lg"
                >
                    <BookOpen
                        style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
                        className="w-10 h-10 mx-auto mb-4"
                    />
                    <h1
                        style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                        className="text-xl font-bold"
                    >
                        Tuition Not Found
                    </h1>
                    <p
                        style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                        className="text-sm mt-2"
                    >
                        {error || "This tuition is currently unavailable."}
                    </p>
                    <Link
                        href="/tuitions"
                        className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Browse Tuitions
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <section
            style={{
                backgroundColor: isDark ? "#020617" : "#f8fafc",
                color: isDark ? "#f8fafc" : "#0f172a",
            }}
            className="min-h-screen transition-colors"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <Link
                    href="/tuitions"
                    style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
                    className="inline-flex items-center gap-2 text-sm font-semibold hover:underline mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Tuitions
                </Link>

                <div
                    style={{
                        backgroundColor: isDark ? "#0f172a" : "#ffffff",
                        borderColor: isDark ? "#1e293b" : "#e2e8f0",
                    }}
                    className="border rounded-2xl overflow-hidden shadow-sm transition-colors"
                >
                    {tuition.bannerImage && (
                        <div
                            style={{ backgroundColor: isDark ? "#1e293b" : "#f1f5f9" }}
                            className="h-56 sm:h-72"
                        >
                            <Image
                                src={tuition.bannerImage}
                                alt={tuition.title}
                                width={1200}
                                height={480}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="p-5 sm:p-8">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span
                                style={{
                                    backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                    color: isDark ? "#7dd3fc" : "#075985",
                                }}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                            >
                                {tuition.subject}
                            </span>
                            <span
                                style={{
                                    backgroundColor: isDark ? "#064e3b" : "#ecfdf5",
                                    color: isDark ? "#6ee7b7" : "#047857",
                                }}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                            >
                                {tuition.mode}
                            </span>
                        </div>

                        <h1
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-2xl sm:text-3xl font-bold"
                        >
                            {tuition.title}
                        </h1>

                        <p
                            style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                            className="text-sm mt-2"
                        >
                            Find the right learning support for your academic goals.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                            <InfoItem
                                icon={<GraduationCap />}
                                label="Class Level"
                                value={tuition.classLevel}
                                isDark={isDark}
                            />

                            <InfoItem
                                icon={<Laptop />}
                                label="Teaching Mode"
                                value={tuition.mode}
                                isDark={isDark}
                            />

                            <InfoItem
                                icon={<MapPin />}
                                label="Location"
                                value={tuition.location || "Not specified"}
                                isDark={isDark}
                            />

                            <InfoItem
                                icon={<Wallet />}
                                label="Monthly Fee"
                                value={`BDT ${Number(tuition.monthlyFee).toLocaleString()}`}
                                isDark={isDark}
                            />

                            <InfoItem
                                icon={<CalendarDays />}
                                label="Days Per Week"
                                value={`${tuition.daysPerWeek} days`}
                                isDark={isDark}
                            />

                            <InfoItem
                                icon={<UserCheck />}
                                label="Tutor"
                                value={tuition.tutorName}
                                isDark={isDark}
                            />
                        </div>

                        <div
                            style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
                            className="mt-9 border-t pt-7"
                        >
                            <h2
                                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                className="text-lg font-bold"
                            >
                                Tuition Description
                            </h2>
                            <p
                                style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                className="text-sm leading-7 mt-3 whitespace-pre-line"
                            >
                                {tuition.description}
                            </p>
                        </div>

                        <div
                            style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
                            className="mt-8 border-t pt-7"
                        >
                            <h2
                                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                className="text-lg font-bold"
                            >
                                Tutor Information
                            </h2>
                            <div
                                style={{
                                    backgroundColor: isDark ? "#1e293b" : "#f8fafc",
                                    borderColor: isDark ? "#334155" : "#e2e8f0",
                                }}
                                className="mt-4 p-4 rounded-xl border"
                            >
                                <p
                                    style={{ color: isDark ? "#f8fafc" : "#1e293b" }}
                                    className="text-sm font-semibold"
                                >
                                    {tuition.tutorName}
                                </p>
                                <p
                                    style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                                    className="text-sm mt-1"
                                >
                                    {tuition.tutorEmail}
                                </p>
                            </div>
                        </div>

                        <div
                            style={{
                                backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                borderColor: isDark ? "#0369a1" : "#e0f2fe",
                            }}
                            className="mt-8 p-5 rounded-2xl border"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <p
                                        style={{ color: isDark ? "#bae6fd" : "#475569" }}
                                        className="text-sm"
                                    >
                                        Monthly Tuition Fee
                                    </p>
                                    <p
                                        style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                        className="text-2xl font-bold mt-1"
                                    >
                                        BDT {Number(tuition.monthlyFee).toLocaleString()}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleApply}
                                    disabled={applying}
                                    className="px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
                                >
                                    {applying ? "Applying..." : "Apply Now"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function InfoItem({
    icon,
    label,
    value,
    isDark,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    isDark: boolean;
}) {
    return (
        <div
            style={{
                backgroundColor: isDark ? "#1e293b" : "#ffffff",
                borderColor: isDark ? "#334155" : "#f1f5f9",
            }}
            className="flex items-center gap-3 p-4 rounded-xl border transition-colors"
        >
            <div
                style={{
                    backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                    color: isDark ? "#38bdf8" : "#0284C7",
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5"
            >
                {icon}
            </div>
            <div className="min-w-0">
                <p
                    style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                    className="text-xs"
                >
                    {label}
                </p>
                <p
                    style={{ color: isDark ? "#ffffff" : "#1e293b" }}
                    className="text-sm font-semibold break-words"
                >
                    {value}
                </p>
            </div>
        </div>
    );
}