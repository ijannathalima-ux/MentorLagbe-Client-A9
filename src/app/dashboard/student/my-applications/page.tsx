"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import { toast } from "react-hot-toast";
import {
    CalendarDays,
    BookOpen,
    Trash2,
    X,
} from "lucide-react";
import Image from "next/image";

interface Application {
    _id: string;
    tuitionId: string;
    tuitionTitle: string;
    studentName: string;
    studentEmail: string;
    tutorId: string | null;
    tutorName?: string;
    tutorEmail: string | null;
    bannerImage?: string;
    subject?: string;
    classLevel?: string;
    mode?: string;
    status: "pending" | "accepted" | "rejected";
    appliedAt: string;
}

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function MyApplicationsPage() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [cancelTarget, setCancelTarget] = useState<Application | null>(null);

    const fetchApplications = async () => {
        try {
            const { data } = await authClient.token();
            const token = data?.token;

            if (!token) {
                toast.error("Please sign in first.");
                return;
            }

            const response = await fetch(
                `${SERVER_URL}/student/applications`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    cache: "no-store",
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to load applications.");
            }

            setApplications(result.applications || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load applications.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const loadApplications = async () => {
            await fetchApplications();
        };

        loadApplications();
    }, []);

    const handleCancel = async (id: string) => {
        try {
            setDeletingId(id);

            const { data } = await authClient.token();
            const token = data?.token;

            if (!token) {
                toast.error("Please sign in first.");
                return;
            }

            const response = await fetch(
                `${SERVER_URL}/applications/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to cancel application.");
            }

            setApplications((previous) =>
                previous.filter((application) => application._id !== id)
            );

            setCancelTarget(null);
            toast.success("Application deleted successfully.");
        } catch (error) {
            console.error(error);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const getStatusStyle = (status: Application["status"]): React.CSSProperties => {
        switch (status) {
            case "accepted":
                return {
                    backgroundColor: isDark ? "#064e3b" : "#dcfce7",
                    color: isDark ? "#6ee7b7" : "#15803d",
                };
            case "rejected":
                return {
                    backgroundColor: isDark ? "#450a0a" : "#fee2e2",
                    color: isDark ? "#fca5a5" : "#b91c1c",
                };
            default:
                return {
                    backgroundColor: isDark ? "#451a03" : "#fef9c3",
                    color: isDark ? "#fde047" : "#a16207",
                };
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <p
                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    className="text-sm font-medium"
                >
                    Loading your applications...
                </p>
            </div>
        );
    }

    return (
        <section
            style={{ color: isDark ? "#f8fafc" : "#0f172a" }}
            className="space-y-6 transition-colors"
        >
            <div>
                <h1
                    style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                    className="text-2xl font-bold"
                >
                    My Applications
                </h1>
                <p
                    style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                    className="mt-2 text-sm"
                >
                    Track and manage your tuition applications.
                </p>
            </div>

            <div
                style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                }}
                className="rounded-xl border p-5 transition-colors"
            >
                <p
                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    className="text-sm"
                >
                    Total Applications
                </p>
                <h2
                    style={{ color: isDark ? "#38bdf8" : "#0284c7" }}
                    className="mt-2 text-3xl font-bold"
                >
                    {applications.length}
                </h2>
            </div>

            {applications.length === 0 ? (
                <div
                    style={{
                        backgroundColor: isDark ? "#0f172a" : "#ffffff",
                        borderColor: isDark ? "#334155" : "#cbd5e1",
                    }}
                    className="rounded-xl border border-dashed px-6 py-16 text-center transition-colors"
                >
                    <BookOpen
                        style={{ color: isDark ? "#64748b" : "#94a3b8" }}
                        className="mx-auto mb-4 h-12 w-12"
                    />

                    <h2
                        style={{ color: isDark ? "#ffffff" : "#1e293b" }}
                        className="text-lg font-semibold"
                    >
                        No Applications Yet
                    </h2>

                    <p
                        style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                        className="mt-2 text-sm"
                    >
                        You have not applied for any tuition yet.
                    </p>
                </div>
            ) : (
                <div className="grid gap-5">
                    {applications.map((application) => (
                        <div
                            key={application._id}
                            style={{
                                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                            }}
                            className="overflow-hidden rounded-xl border shadow-sm transition hover:shadow-md"
                        >
                            <div className="flex flex-col sm:flex-row">
                                {application.bannerImage ? (
                                    <div
                                        style={{
                                            backgroundColor: isDark ? "#1e293b" : "#f1f5f9",
                                        }}
                                        className="h-52 w-full shrink-0 sm:h-auto sm:w-64"
                                    >
                                        <Image
                                            src={application.bannerImage}
                                            alt={application.tuitionTitle}
                                            width={256}
                                            height={192}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div
                                        style={{
                                            backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                        }}
                                        className="flex h-40 w-full shrink-0 items-center justify-center sm:h-auto sm:w-64"
                                    >
                                        <BookOpen
                                            style={{
                                                color: isDark ? "#0369a1" : "#7dd3fc",
                                            }}
                                            className="h-14 w-14"
                                        />
                                    </div>
                                )}

                                <div className="flex flex-1 flex-col justify-between p-5">
                                    <div>
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h2
                                                    style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                                    className="text-lg font-bold"
                                                >
                                                    {application.tuitionTitle}
                                                </h2>

                                                <p
                                                    style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                                                    className="mt-2 text-sm"
                                                >
                                                    Tutor:{" "}
                                                    {application.tutorName ||
                                                        application.tutorEmail ||
                                                        "Not available"}
                                                </p>
                                            </div>

                                            <span
                                                style={getStatusStyle(application.status)}
                                                className="rounded-full px-3 py-1 text-xs font-semibold capitalize"
                                            >
                                                {application.status}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {application.subject && (
                                                <span
                                                    style={{
                                                        backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                                                        color: isDark ? "#7dd3fc" : "#0369a1",
                                                    }}
                                                    className="rounded-md px-3 py-1 text-xs font-medium"
                                                >
                                                    {application.subject}
                                                </span>
                                            )}

                                            {application.classLevel && (
                                                <span
                                                    style={{
                                                        backgroundColor: isDark ? "#1e293b" : "#f1f5f9",
                                                        color: isDark ? "#cbd5e1" : "#475569",
                                                    }}
                                                    className="rounded-md px-3 py-1 text-xs font-medium"
                                                >
                                                    {application.classLevel}
                                                </span>
                                            )}

                                            {application.mode && (
                                                <span
                                                    style={{
                                                        backgroundColor: isDark ? "#1e293b" : "#f1f5f9",
                                                        color: isDark ? "#cbd5e1" : "#475569",
                                                    }}
                                                    className="rounded-md px-3 py-1 text-xs font-medium"
                                                >
                                                    {application.mode}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div
                                        style={{
                                            borderTopColor: isDark ? "#1e293b" : "#f1f5f9",
                                        }}
                                        className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                                    >
                                        <p
                                            style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                                            className="flex items-center gap-2 text-sm"
                                        >
                                            <CalendarDays className="h-4 w-4" />
                                            Applied:{" "}
                                            {new Date(application.appliedAt).toLocaleDateString()}
                                        </p>

                                        {application.status === "pending" && (
                                            <button
                                                type="button"
                                                onClick={() => setCancelTarget(application)}
                                                style={{
                                                    backgroundColor: isDark ? "#450a0a" : "transparent",
                                                    borderColor: isDark ? "#991b1b" : "#fecaca",
                                                    color: isDark ? "#fca5a5" : "#dc2626",
                                                }}
                                                className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:opacity-90 cursor-pointer"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                                Delete Application
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Confirmation Modal */}
            {cancelTarget && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!deletingId) setCancelTarget(null);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cancel-modal-title"
                        style={{
                            backgroundColor: isDark ? "#0f172a" : "#ffffff",
                            borderColor: isDark ? "#1e293b" : "#e2e8f0",
                            color: isDark ? "#f8fafc" : "#0f172a",
                        }}
                        className="relative w-full max-w-md rounded-2xl border p-6 shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setCancelTarget(null)}
                            disabled={deletingId === cancelTarget._id}
                            style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                            className="absolute right-4 top-4 rounded-full p-2 transition hover:opacity-80 disabled:opacity-50 cursor-pointer"
                            aria-label="Close modal"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div
                            style={{
                                backgroundColor: isDark ? "#450a0a" : "#fef2f2",
                            }}
                            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                        >
                            <Trash2
                                style={{ color: isDark ? "#f87171" : "#ef4444" }}
                                className="h-8 w-8"
                            />
                        </div>

                        <h2
                            id="cancel-modal-title"
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-center text-xl font-bold"
                        >
                            Delete Application?
                        </h2>

                        <p
                            style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                            className="mt-3 text-center text-sm leading-6"
                        >
                            Are you sure you want to cancel your application for{" "}
                            <span
                                style={{ color: isDark ? "#ffffff" : "#1e293b" }}
                                className="font-semibold"
                            >
                                {cancelTarget.tuitionTitle}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setCancelTarget(null)}
                                disabled={deletingId === cancelTarget._id}
                                style={{
                                    backgroundColor: isDark ? "#1e293b" : "#ffffff",
                                    borderColor: isDark ? "#334155" : "#e2e8f0",
                                    color: isDark ? "#e2e8f0" : "#334155",
                                }}
                                className="flex-1 rounded-lg border px-4 py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
                            >
                                Keep Application
                            </button>

                            <button
                                type="button"
                                onClick={() => handleCancel(cancelTarget._id)}
                                disabled={deletingId === cancelTarget._id}
                                className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {deletingId === cancelTarget._id
                                    ? "Deleting..."
                                    : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
