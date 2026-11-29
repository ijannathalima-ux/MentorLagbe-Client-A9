"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
    Loader2,
    BookOpen,
    MapPin,
    Wallet,
    CalendarDays,
    Pencil,
    Trash2,
} from "lucide-react";
import Image from "next/image";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface Tuition {
    _id: string;
    title: string;
    subject: string;
    classLevel: string;
    mode: string;
    location: string;
    monthlyFee: number;
    daysPerWeek: number;
    description: string;
    bannerImage?: string;
    approvalStatus: "pending" | "approved" | "rejected";
    isActive: boolean;
    createdAt: string;
}

export default function MyTuitionsPage() {
    const router = useRouter();

    const [tuitions, setTuitions] = useState<Tuition[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [tuitionToDelete, setTuitionToDelete] = useState<Tuition | null>(null);
    const [actionError, setActionError] = useState("");
    const [updatingId, setUpdatingId] = useState("");
    const [deletingId, setDeletingId] = useState("");

    const fetchMyTuitions = async () => {
        try {
            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again.");
            }

            const response = await fetch(`${SERVER_URL}/my-tuitions`, {
                headers: {
                    Authorization: `Bearer ${data.token}`,
                },
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to fetch tuitions.");
            }

            setTuitions(result.tuitions || []);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const loadTuitions = async () => {
            await fetchMyTuitions();
        };

        loadTuitions();
    }, []);

    // Activate / Deactivate Tuition
    const toggleTuitionStatus = async (tuition: Tuition) => {
        try {
            setActionError("");
            setUpdatingId(tuition._id);

            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again.");
            }

            const response = await fetch(
                `${SERVER_URL}/my-tuitions/${tuition._id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${data.token}`,
                    },
                    body: JSON.stringify({
                        isActive: !tuition.isActive,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.msg || "Failed to update tuition status."
                );
            }

            setTuitions((previousTuitions) =>
                previousTuitions.map((item) =>
                    item._id === tuition._id
                        ? { ...item, isActive: !item.isActive }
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

    // Edit Tuition
    const handleEdit = (id: string) => {
        router.push(`/dashboard/tutor/my-tuitions/${id}/edit`);
    };

    // Delete Tuition
    const handleDelete = async (tuition: Tuition) => {

        try {
            setTuitionToDelete(null);
            setActionError("");
            setDeletingId(tuition._id);

            if (!SERVER_URL) {
                throw new Error("Server URL is not configured.");
            }

            const { data, error: tokenError } = await authClient.token();

            if (tokenError || !data?.token) {
                throw new Error("Please login again.");
            }

            const response = await fetch(
                `${SERVER_URL}/my-tuitions/${tuition._id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${data.token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.msg || "Failed to delete tuition."
                );
            }

            setTuitions((previousTuitions) =>
                previousTuitions.filter(
                    (item) => item._id !== tuition._id
                )
            );
        } catch (err) {
            setActionError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setDeletingId("");
        }
    };

    const statusClass = (status: string) => {
        if (status === "approved") {
            return "bg-emerald-50 text-emerald-700 border-emerald-200";
        }

        if (status === "rejected") {
            return "bg-rose-50 text-rose-700 border-rose-200";
        }

        return "bg-amber-50 text-amber-700 border-amber-200";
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
                        My Tuitions
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage all your posted tuition listings.
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-48 items-center justify-center gap-2 text-[#0284C7]">
                        <Loader2 className="animate-spin" size={22} />
                        <span className="text-sm font-medium">
                            Loading your tuitions...
                        </span>
                    </div>
                )}

                {/* Error */}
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
                {!loading && !error && tuitions.length === 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
                        <BookOpen
                            size={42}
                            className="mx-auto mb-4 text-[#0284C7]"
                        />

                        <h2 className="text-xl font-bold text-[#0F172A]">
                            No Tuitions Found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You have not posted any tuition yet.
                        </p>
                    </div>
                )}

                {/* Tuition List */}
                {!loading && !error && tuitions.length > 0 && (
                    <div className="space-y-5">

                        <p className="text-sm font-semibold text-slate-600">
                            Total Tuitions: {tuitions.length}
                        </p>

                        {tuitions.map((tuition) => (
                            <div
                                key={tuition._id}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >
                                {tuition.bannerImage && (
                                    <Image
                                        src={tuition.bannerImage}
                                        alt={tuition.title}
                                        width={1200}
                                        height={480}
                                        className="h-48 w-full object-cover"
                                    />
                                )}

                                <div className="p-5 sm:p-6">

                                    {/* Title and Status */}
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <h2 className="text-xl font-bold text-[#0F172A]">
                                                {tuition.title}
                                            </h2>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {tuition.subject} • {tuition.classLevel}
                                            </p>
                                        </div>

                                        <span
                                            className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusClass(tuition.approvalStatus)}`}
                                        >
                                            {tuition.approvalStatus}
                                        </span>
                                    </div>

                                    {/* Tuition Information */}
                                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <BookOpen size={17} className="text-[#0284C7]" />
                                            {tuition.mode}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <MapPin size={17} className="text-[#0284C7]" />
                                            {tuition.location || "Online"}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Wallet size={17} className="text-[#0284C7]" />
                                            ৳{tuition.monthlyFee}/month
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <CalendarDays size={17} className="text-[#0284C7]" />
                                            {tuition.daysPerWeek} days/week
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="mt-5 whitespace-pre-line text-sm leading-6 text-slate-600">
                                        {tuition.description}
                                    </p>

                                    {/* Active Status */}
                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

                                        <span
                                            className={`text-xs font-semibold ${tuition.isActive
                                                ? "text-[#0284C7]"
                                                : "text-slate-500"
                                                }`}
                                        >
                                            {tuition.isActive ? "Active" : "Inactive"}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => toggleTuitionStatus(tuition)}
                                            disabled={
                                                updatingId === tuition._id ||
                                                deletingId === tuition._id
                                            }
                                            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${tuition.isActive
                                                ? "bg-slate-600 hover:bg-slate-700"
                                                : "bg-[#0284C7] hover:bg-[#0369A1]"
                                                }`}
                                        >
                                            {updatingId === tuition._id ? (
                                                <span className="flex items-center gap-2">
                                                    <Loader2 size={16} className="animate-spin" />
                                                    Updating...
                                                </span>
                                            ) : tuition.isActive ? (
                                                "Deactivate"
                                            ) : (
                                                "Activate"
                                            )}
                                        </button>
                                    </div>

                                    {/* Edit and Delete Buttons */}
                                    <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(tuition._id)}
                                            disabled={
                                                deletingId === tuition._id ||
                                                updatingId === tuition._id
                                            }
                                            className="flex items-center justify-center gap-2 rounded-lg border border-[#0284C7] px-5 py-2.5 text-sm font-semibold text-[#0284C7] transition hover:bg-[#E0F7FF] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Pencil size={16} />
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setTuitionToDelete(tuition)}
                                            disabled={
                                                deletingId === tuition._id ||
                                                updatingId === tuition._id
                                            }
                                            className="flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {deletingId === tuition._id ? (
                                                <>
                                                    <Loader2 size={16} className="animate-spin" />
                                                    Deleting...
                                                </>
                                            ) : (
                                                <>
                                                    <Trash2 size={16} />
                                                    Delete
                                                </>
                                            )}
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {tuitionToDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
                    onClick={() => setTuitionToDelete(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                        className="w-full max-w-md rounded-2xl border border-sky-100 bg-white p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                            <Trash2 className="h-7 w-7 text-red-500" />
                        </div>

                        <h2
                            id="delete-modal-title"
                            className="text-center text-xl font-bold text-[#0F172A]"
                        >
                            Delete Tuition?
                        </h2>

                        <p className="mt-3 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-[#0F172A]">
                                {tuitionToDelete.title}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setTuitionToDelete(null)}
                                disabled={deletingId === tuitionToDelete._id}
                                className="flex-1 rounded-xl border border-sky-200 bg-[#E0F7FF] px-4 py-3 font-semibold text-[#0369A1] transition hover:bg-sky-100 disabled:opacity-60"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDelete(tuitionToDelete)}
                                disabled={deletingId === tuitionToDelete._id}
                                className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {deletingId === tuitionToDelete._id
                                    ? "Deleting..."
                                    : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
