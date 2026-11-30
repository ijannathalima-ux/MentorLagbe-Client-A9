"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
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

    const getStatusStyle = (status: Application["status"]) => {
        switch (status) {
            case "accepted":
                return "bg-green-100 text-green-700";
            case "rejected":
                return "bg-red-100 text-red-700";
            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <p className="text-slate-500">
                    Loading your applications...
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    My Applications
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Track and manage your tuition applications.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">
                    Total Applications
                </p>
                <h2 className="mt-2 text-3xl font-bold text-sky-600">
                    {applications.length}
                </h2>
            </div>

            {applications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <BookOpen className="mx-auto mb-4 h-12 w-12 text-slate-400" />

                    <h2 className="text-lg font-semibold text-slate-800">
                        No Applications Yet
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        You have not applied for any tuition yet.
                    </p>
                </div>
            ) : (
                <div className="grid gap-5">
                    {applications.map((application) => (
                        <div
                            key={application._id}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                        >
                            <div className="flex flex-col sm:flex-row">
                                {application.bannerImage ? (
                                    <div className="h-52 w-full shrink-0 bg-slate-100 sm:h-auto sm:w-64">
                                        <Image
                                            src={application.bannerImage}
                                            alt={application.tuitionTitle}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex h-40 w-full shrink-0 items-center justify-center bg-sky-50 sm:h-auto sm:w-64">
                                        <BookOpen className="h-14 w-14 text-sky-300" />
                                    </div>
                                )}

                                <div className="flex flex-1 flex-col justify-between p-5">
                                    <div>
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h2 className="text-lg font-bold text-slate-900">
                                                    {application.tuitionTitle}
                                                </h2>

                                                <p className="mt-2 text-sm text-slate-500">
                                                    Tutor:{" "}
                                                    {application.tutorName ||
                                                        application.tutorEmail ||
                                                        "Not available"}
                                                </p>
                                            </div>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                                                    application.status
                                                )}`}
                                            >
                                                {application.status}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {application.subject && (
                                                <span className="rounded-md bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                                                    {application.subject}
                                                </span>
                                            )}

                                            {application.classLevel && (
                                                <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                                    {application.classLevel}
                                                </span>
                                            )}

                                            {application.mode && (
                                                <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                                    {application.mode}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                        <p className="flex items-center gap-2 text-sm text-slate-500">
                                            <CalendarDays className="h-4 w-4" />
                                            Applied:{" "}
                                            {new Date(
                                                application.appliedAt
                                            ).toLocaleDateString()}
                                        </p>

                                        {application.status === "pending" && (
                                            <button
                                                onClick={() =>
                                                    setCancelTarget(application)
                                                }
                                                className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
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
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!deletingId) setCancelTarget(null);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cancel-modal-title"
                        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            onClick={() => setCancelTarget(null)}
                            disabled={deletingId === cancelTarget._id}
                            className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                            aria-label="Close modal"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                            <Trash2 className="h-8 w-8 text-red-500" />
                        </div>

                        <h2
                            id="cancel-modal-title"
                            className="text-center text-xl font-bold text-slate-900"
                        >
                            Delete Application?
                        </h2>

                        <p className="mt-3 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to cancel your application
                            for{" "}
                            <span className="font-semibold text-slate-800">
                                {cancelTarget.tuitionTitle}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                onClick={() => setCancelTarget(null)}
                                disabled={deletingId === cancelTarget._id}
                                className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                            >
                                Keep Application
                            </button>

                            <button
                                onClick={() =>
                                    handleCancel(cancelTarget._id)
                                }
                                disabled={deletingId === cancelTarget._id}
                                className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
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

