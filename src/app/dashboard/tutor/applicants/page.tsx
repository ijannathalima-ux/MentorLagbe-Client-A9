"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
    Loader2,
    Users,
    BookOpen,
    Mail,
    CalendarDays,
    CheckCircle,
    XCircle,
} from "lucide-react";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface Application {
    _id: string;
    tuitionId: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    tutorId: string | null;
    tutorName: string;
    tutorEmail: string | null;
    tuitionTitle: string;
    status: "pending" | "accepted" | "rejected";
    appliedAt: string;
}

export default function ApplicantsPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [updatingId, setUpdatingId] = useState("");

    const fetchApplications = async () => {
        try {
            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again.");
            }

            const response = await fetch(
                `${SERVER_URL}/tutor/applications`,
                {
                    headers: {
                        Authorization: `Bearer ${data.token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.msg || "Failed to fetch applicants."
                );
            }

            setApplications(result.applications || []);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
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

    const handleStatusUpdate = async (
        application: Application,
        status: "accepted" | "rejected"
    ) => {
        try {
            setActionError("");
            setUpdatingId(application._id);

            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again.");
            }

            const response = await fetch(
                `${SERVER_URL}/applications/${application._id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${data.token}`,
                    },
                    body: JSON.stringify({ status }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.msg || "Failed to update application."
                );
            }

            setApplications((previousApplications) =>
                previousApplications.map((item) =>
                    item._id === application._id
                        ? { ...item, status }
                        : item
                )
            );
        } catch (err) {
            setActionError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setUpdatingId("");
        }
    };

    const statusClass = (status: string) => {
        if (status === "accepted") {
            return "border-emerald-200 bg-emerald-50 text-emerald-700";
        }

        if (status === "rejected") {
            return "border-rose-200 bg-rose-50 text-rose-700";
        }

        return "border-amber-200 bg-amber-50 text-amber-700";
    };

    return (
        <div className="min-h-screen bg-[#F4F8FA] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#0284C7]">
                        Tutor Dashboard
                    </p>

                    <h1 className="text-3xl font-bold text-[#0F172A]">
                        Applicants
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        View and manage students who applied for your tuitions.
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-48 items-center justify-center gap-2 text-[#0284C7]">
                        <Loader2 className="animate-spin" size={22} />
                        <span className="text-sm font-medium">
                            Loading applicants...
                        </span>
                    </div>
                )}

                {/* Fetch Error */}
                {!loading && error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                        {error}
                    </div>
                )}

                {/* Action Error */}
                {!loading && actionError && (
                    <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                        {actionError}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && applications.length === 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
                        <Users
                            size={42}
                            className="mx-auto mb-4 text-[#0284C7]"
                        />

                        <h2 className="text-xl font-bold text-[#0F172A]">
                            No Applicants Yet
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You have not received any tuition applications yet.
                        </p>
                    </div>
                )}

                {/* Applications List */}
                {!loading && !error && applications.length > 0 && (
                    <div className="space-y-5">

                        <p className="text-sm font-semibold text-slate-600">
                            Total Applicants: {applications.length}
                        </p>

                        {applications.map((application) => (
                            <div
                                key={application._id}
                                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                            >
                                {/* Student and Status */}
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <h2 className="text-xl font-bold text-[#0F172A]">
                                            {application.studentName}
                                        </h2>

                                        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                                            <Mail
                                                size={16}
                                                className="text-[#0284C7]"
                                            />
                                            {application.studentEmail}
                                        </p>
                                    </div>

                                    <span
                                        className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusClass(application.status)}`}
                                    >
                                        {application.status}
                                    </span>
                                </div>

                                {/* Tuition Information */}
                                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <BookOpen
                                            size={17}
                                            className="text-[#0284C7]"
                                        />
                                        <span>
                                            <span className="font-semibold text-[#0F172A]">
                                                Tuition:
                                            </span>{" "}
                                            {application.tuitionTitle}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <CalendarDays
                                            size={17}
                                            className="text-[#0284C7]"
                                        />
                                        <span>
                                            Applied on:{" "}
                                            {new Date(
                                                application.appliedAt
                                            ).toLocaleDateString("en-GB")}
                                        </span>
                                    </div>
                                </div>

                                {/* Accept / Reject */}
                                {application.status === "pending" && (
                                    <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleStatusUpdate(
                                                    application,
                                                    "accepted"
                                                )
                                            }
                                            disabled={updatingId === application._id}
                                            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {updatingId === application._id ? (
                                                <Loader2
                                                    size={16}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <CheckCircle size={16} />
                                            )}
                                            Accept
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleStatusUpdate(
                                                    application,
                                                    "rejected"
                                                )
                                            }
                                            disabled={updatingId === application._id}
                                            className="flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {updatingId === application._id ? (
                                                <Loader2
                                                    size={16}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <XCircle size={16} />
                                            )}
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
