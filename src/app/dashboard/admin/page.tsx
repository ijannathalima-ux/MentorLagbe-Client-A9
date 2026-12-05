"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";

interface DashboardStats {
    totalUsers: number;
    totalTutors: number;
    pendingTuitions: number;
    approvedTuitions: number;
    totalRevenue: number;
}

export default function AdminDashboardPage() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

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
        <div
            style={{ color: isDark ? "#f8fafc" : "#0f172a" }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors"
        >
            <h1
                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                className="text-2xl font-bold"
            >
                Admin Dashboard
            </h1>

            <p
                style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                className="mt-1 text-sm"
            >
                Manage users, approve tuitions, and oversee platform activity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                {statCards.map((item) => (
                    <div
                        key={item.label}
                        style={{
                            backgroundColor: isDark ? "#0f172a" : "#ffffff",
                            borderColor: isDark ? "#1e293b" : "#e2e8f0",
                        }}
                        className="border rounded-2xl p-5 shadow-2xs transition-colors"
                    >
                        <p
                            style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                            className="text-sm font-medium"
                        >
                            {item.label}
                        </p>

                        <p
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-3xl font-bold mt-3"
                        >
                            {loading ? "..." : item.value ?? 0}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
