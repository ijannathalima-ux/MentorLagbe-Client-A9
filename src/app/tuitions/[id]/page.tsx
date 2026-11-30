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
                    ? data.tuitions.find(
                        (item: Tuition) => item._id === id
                    )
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
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="w-8 h-8 animate-spin text-sky-700" />
            </div>
        );
    }

    if (error || !tuition) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center max-w-md w-full">
                    <BookOpen className="w-10 h-10 text-sky-700 mx-auto mb-4" />
                    <h1 className="text-xl font-bold text-slate-900">
                        Tuition Not Found
                    </h1>
                    <p className="text-sm text-slate-500 mt-2">
                        {error || "This tuition is currently unavailable."}
                    </p>
                    <Link
                        href="/tuitions"
                        className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Browse Tuitions
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                <Link
                    href="/tuitions"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Tuitions
                </Link>

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                    {tuition.bannerImage && (
                        <div className="h-56 sm:h-72 bg-slate-100">
                            <Image
                                src={tuition.bannerImage}
                                alt={tuition.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="p-5 sm:p-8">

                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1.5 rounded-full bg-sky-50 text-sky-800 text-xs font-semibold">
                                {tuition.subject}
                            </span>
                            <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                                {tuition.mode}
                            </span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                            {tuition.title}
                        </h1>

                        <p className="text-sm text-slate-500 mt-2">
                            Find the right learning support for your academic goals.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">

                            <InfoItem
                                icon={<GraduationCap />}
                                label="Class Level"
                                value={tuition.classLevel}
                            />

                            <InfoItem
                                icon={<Laptop />}
                                label="Teaching Mode"
                                value={tuition.mode}
                            />

                            <InfoItem
                                icon={<MapPin />}
                                label="Location"
                                value={tuition.location || "Not specified"}
                            />

                            <InfoItem
                                icon={<Wallet />}
                                label="Monthly Fee"
                                value={`BDT ${Number(tuition.monthlyFee).toLocaleString()}`}
                            />

                            <InfoItem
                                icon={<CalendarDays />}
                                label="Days Per Week"
                                value={`${tuition.daysPerWeek} days`}
                            />

                            <InfoItem
                                icon={<UserCheck />}
                                label="Tutor"
                                value={tuition.tutorName}
                            />
                        </div>

                        <div className="mt-9 border-t border-slate-100 pt-7">
                            <h2 className="text-lg font-bold text-slate-900">
                                Tuition Description
                            </h2>
                            <p className="text-sm text-slate-600 leading-7 mt-3 whitespace-pre-line">
                                {tuition.description}
                            </p>
                        </div>

                        <div className="mt-8 border-t border-slate-100 pt-7">
                            <h2 className="text-lg font-bold text-slate-900">
                                Tutor Information
                            </h2>
                            <div className="mt-4 p-4 rounded-xl bg-slate-50">
                                <p className="text-sm font-semibold text-slate-800">
                                    {tuition.tutorName}
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    {tuition.tutorEmail}
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 p-5 rounded-2xl bg-sky-50 border border-sky-100">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <p className="text-sm text-slate-600">
                                        Monthly Tuition Fee
                                    </p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">
                                        BDT {Number(tuition.monthlyFee).toLocaleString()}
                                    </p>
                                </div>

                                <button
                                    onClick={handleApply}
                                    disabled={applying}
                                    className="px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white text-sm font-semibold transition"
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

function InfoItem({ icon, label, value, }: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 bg-white">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-xs text-slate-500">{label}</p>
                <p className="text-sm font-semibold text-slate-800 break-words">
                    {value}
                </p>
            </div>
        </div>
    );
}
