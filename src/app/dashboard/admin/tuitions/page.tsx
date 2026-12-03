"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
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
    const [tuitions, setTuitions] = useState<Tuition[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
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
                        error instanceof Error
                            ? error.message
                            : "Something went wrong."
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

    
    const updateStatus = async (
        id: string,
        status: "approved" | "rejected"
    ) => {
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
                <p className="text-lg font-medium text-slate-500">
                    Loading tuitions...
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Manage Tuitions
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Review and manage all tuition posts.
                </p>
            </div>

            {error && (
                <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </p>
            )}

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full min-w-225 text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                        <tr>
                            <th className="px-5 py-4">Tuition</th>
                            <th className="px-5 py-4">Tutor</th>
                            <th className="px-5 py-4">Subject / Class</th>
                            <th className="px-5 py-4">Monthly Fee</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {tuitions.map((tuition) => (
                            <tr key={tuition._id} className="hover:bg-slate-50">
                                <td className="px-5 py-4 font-semibold text-slate-800">
                                    {tuition.title}
                                </td>

                                <td className="px-5 py-4">
                                    <p className="font-medium text-slate-800">
                                        {tuition.tutorName}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {tuition.tutorEmail}
                                    </p>
                                </td>

                                <td className="px-5 py-4 text-slate-600">
                                    {tuition.subject}
                                    <p className="text-xs text-slate-400">
                                        {tuition.classLevel}
                                    </p>
                                </td>

                                <td className="px-5 py-4 font-medium text-slate-700">
                                    ৳{tuition.monthlyFee}
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${tuition.approvalStatus === "approved"
                                            ? "bg-green-100 text-green-700"
                                            : tuition.approvalStatus === "rejected"
                                                ? "bg-red-100 text-red-700"
                                                : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {tuition.approvalStatus}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() =>
                                                updateStatus(tuition._id, "approved")
                                            }
                                            disabled={
                                                updatingId === tuition._id ||
                                                tuition.approvalStatus === "approved"
                                            }
                                            className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() =>
                                                updateStatus(tuition._id, "rejected")
                                            }
                                            disabled={
                                                updatingId === tuition._id ||
                                                tuition.approvalStatus === "rejected"
                                            }
                                            className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {tuitions.length === 0 && (
                    <p className="py-10 text-center text-slate-500">
                        No tuition posts found.
                    </p>
                )}
            </div>
        </div>
    );
}
