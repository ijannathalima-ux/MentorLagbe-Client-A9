"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import toast from "react-hot-toast";

interface Tuition {
    _id: string;
    title: string;
    tutorName: string;
    tutorEmail: string;
    subject: string;
    classLevel: string;
    monthlyFee: number;
    approvalStatus: "pending" | "approved" | "rejected";
    createdAt: string;
}

export default function AdminTuitionsPage() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const [tuitions, setTuitions] = useState<Tuition[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
    const [error] = useState("");

    const fetchTuitions = useCallback(async () => {
        try {
            const { data } = await authClient.token();
            const token = data?.token;

            if (!token) {
                throw new Error("Authentication token not found.");
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/tuitions`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to load tuitions.");
            }

            setTuitions(result.tuitions || []);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        const loadTuitions = async () => {
            try {
                const { data } = await authClient.token();
                const token = data?.token;

                if (!token) {
                    throw new Error("Authentication token not found.");
                }

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/tuitions`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.msg || "Failed to load tuitions.");
                }

                if (!ignore) {
                    setTuitions(result.tuitions || []);
                }
            } catch (error) {
                if (!ignore) {
                    toast.error(
                        error instanceof Error ? error.message : "Something went wrong."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadTuitions();

        return () => {
            ignore = true;
        };
    }, []);

    const updateStatus = async (id: string, status: "approved" | "rejected") => {
        try {
            setUpdatingId(id);

            const { data } = await authClient.token();
            const token = data?.token;

            if (!token) {
                throw new Error("Authentication token not found.");
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/tuitions/${id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ status }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to update status.");
            }

            toast.success(result.msg || `Tuition ${status} successfully!`);

            await fetchTuitions();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-75 items-center justify-center">
                <p
                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    className="text-lg font-medium"
                >
                    Loading tuitions...
                </p>
            </div>
        );
    }

    return (
        <div
            style={{ color: isDark ? "#f8fafc" : "#0f172a" }}
            className="space-y-6 transition-colors"
        >
            <div>
                <h1
                    style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                    className="text-2xl font-bold"
                >
                    Manage Tuitions
                </h1>
                <p
                    style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                    className="mt-1 text-sm"
                >
                    Review and manage all tuition posts.
                </p>
            </div>

            {error && (
                <p
                    style={{
                        backgroundColor: isDark ? "#450a0a" : "#fef2f2",
                        color: isDark ? "#fca5a5" : "#dc2626",
                    }}
                    className="rounded-lg p-4 text-sm"
                >
                    {error}
                </p>
            )}

            <div
                style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderColor: isDark ? "#1e293b" : "#e2e8f0",
                }}
                className="overflow-x-auto rounded-xl border transition-colors"
            >
                <table className="w-full min-w-225 text-left text-sm">
                    <thead
                        style={{
                            backgroundColor: isDark ? "#1e293b" : "#f8fafc",
                            color: isDark ? "#cbd5e1" : "#475569",
                        }}
                    >
                        <tr>
                            <th className="px-5 py-4 font-semibold">Tuition</th>
                            <th className="px-5 py-4 font-semibold">Tutor</th>
                            <th className="px-5 py-4 font-semibold">Subject / Class</th>
                            <th className="px-5 py-4 font-semibold">Monthly Fee</th>
                            <th className="px-5 py-4 font-semibold">Status</th>
                            <th className="px-5 py-4 font-semibold">Actions</th>
                        </tr>
                    </thead>

                    <tbody
                        style={{
                            borderColor: isDark ? "#1e293b" : "#f1f5f9",
                        }}
                        className="divide-y"
                    >
                        {tuitions.map((tuition) => {
                            const isRowHovered = hoveredRowId === tuition._id;

                            return (
                                <tr
                                    key={tuition._id}
                                    onMouseEnter={() => setHoveredRowId(tuition._id)}
                                    onMouseLeave={() => setHoveredRowId(null)}
                                    style={{
                                        backgroundColor: isRowHovered
                                            ? isDark
                                                ? "#1e293b"
                                                : "#f8fafc"
                                            : "transparent",
                                        borderColor: isDark ? "#1e293b" : "#f1f5f9",
                                    }}
                                    className="transition-colors"
                                >
                                    <td
                                        style={{ color: isDark ? "#ffffff" : "#1e293b" }}
                                        className="px-5 py-4 font-semibold"
                                    >
                                        {tuition.title}
                                    </td>

                                    <td className="px-5 py-4">
                                        <p
                                            style={{ color: isDark ? "#f8fafc" : "#1e293b" }}
                                            className="font-medium"
                                        >
                                            {tuition.tutorName}
                                        </p>
                                        <p
                                            style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                                            className="text-xs"
                                        >
                                            {tuition.tutorEmail}
                                        </p>
                                    </td>

                                    <td
                                        style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                        className="px-5 py-4"
                                    >
                                        {tuition.subject}
                                        <p
                                            style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                                            className="text-xs"
                                        >
                                            {tuition.classLevel}
                                        </p>
                                    </td>

                                    <td
                                        style={{ color: isDark ? "#e2e8f0" : "#334155" }}
                                        className="px-5 py-4 font-medium"
                                    >
                                        ৳{tuition.monthlyFee}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            style={
                                                tuition.approvalStatus === "approved"
                                                    ? {
                                                        backgroundColor: isDark ? "#064e3b" : "#dcfce7",
                                                        color: isDark ? "#6ee7b7" : "#15803d",
                                                    }
                                                    : tuition.approvalStatus === "rejected"
                                                        ? {
                                                            backgroundColor: isDark ? "#450a0a" : "#fee2e2",
                                                            color: isDark ? "#fca5a5" : "#b91c1c",
                                                        }
                                                        : {
                                                            backgroundColor: isDark ? "#451a03" : "#fef9c3",
                                                            color: isDark ? "#fde047" : "#a16207",
                                                        }
                                            }
                                            className="rounded-full px-3 py-1 text-xs font-semibold capitalize"
                                        >
                                            {tuition.approvalStatus}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => updateStatus(tuition._id, "approved")}
                                                disabled={
                                                    updatingId === tuition._id ||
                                                    tuition.approvalStatus === "approved"
                                                }
                                                className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer transition"
                                            >
                                                Approve
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => updateStatus(tuition._id, "rejected")}
                                                disabled={
                                                    updatingId === tuition._id ||
                                                    tuition.approvalStatus === "rejected"
                                                }
                                                className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer transition"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {tuitions.length === 0 && (
                    <p
                        style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                        className="py-10 text-center"
                    >
                        No tuition posts found.
                    </p>
                )}
            </div>
        </div>
    );
}
