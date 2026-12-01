"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

interface DashboardStats {
    totalUsers: number;
    totalTutors: number;
    pendingTuitions: number;
    approvedTuitions: number;
    totalRevenue: number;
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const { data } = await authClient.token();
                const token = data?.token;

                if (!token) {
                    throw new Error("Authentication token not found.");
                }

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/dashboard-stats`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.msg || "Failed to fetch dashboard stats.");
                }

                setStats(result);
            } catch (error) {
                console.error("Admin dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const statCards = [
        { label: "Total Users", value: stats?.totalUsers },
        { label: "Total Tutors", value: stats?.totalTutors },
        { label: "Pending Tuitions", value: stats?.pendingTuitions },
        { label: "Approved Tuitions", value: stats?.approvedTuitions },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-slate-900">
                Admin Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-600">
                Manage users, approve tuitions, and oversee platform activity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                {statCards.map((item) => (
                    <div
                        key={item.label}
                        className="bg-white border border-slate-200 rounded-2xl p-5"
                    >
                        <p className="text-sm font-medium text-slate-500">
                            {item.label}
                        </p>

                        <p className="text-3xl font-bold text-slate-900 mt-3">
                            {loading ? "..." : item.value ?? 0}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
