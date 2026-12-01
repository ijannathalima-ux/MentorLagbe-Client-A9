"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

interface User {
    _id: string;
    name: string;
    email: string;
    role: "student" | "tutor" | "admin";
    plan: "free" | "pro";
    createdAt: string;
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await authClient.token();
                const token = data?.token;

                if (!token) {
                    throw new Error("Authentication token not found.");
                }

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/users`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.msg || "Failed to fetch users.");
                }

                setUsers(result);
            } catch (error) {
                console.error("Admin users error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleRoleChange = async (userId: string, newRole: User["role"]) => {
        try {
            setUpdatingId(userId);
            setMessage("");

            const { data } = await authClient.token();
            const token = data?.token;

            if (!token) {
                throw new Error("Authentication token not found.");
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/users/${userId}/role`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ role: newRole }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.msg || "Failed to update role.");
            }

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user._id === userId
                        ? { ...user, role: newRole }
                        : user
                )
            );

            setMessage("User role updated successfully!");
        } catch (error) {
            setMessage(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Manage Users
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                    View and manage all registered users.
                </p>
            </div>

            {message && (
                <p className="mb-4 text-sm font-medium text-sky-700">
                    {message}
                </p>
            )}

            <div className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-slate-200">
                    <h2 className="font-semibold text-slate-900">
                        All Users ({users.length})
                    </h2>
                </div>

                {loading ? (
                    <p className="p-6 text-sm text-slate-500">
                        Loading users...
                    </p>
                ) : users.length === 0 ? (
                    <p className="p-6 text-sm text-slate-500">
                        No users found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-600">
                                <tr>
                                    <th className="px-5 py-4">Name</th>
                                    <th className="px-5 py-4">Email</th>
                                    <th className="px-5 py-4">Role</th>
                                    <th className="px-5 py-4">Plan</th>
                                    <th className="px-5 py-4">Joined</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {users.map((user) => (
                                    <tr key={user._id}>
                                        <td className="px-5 py-4 font-medium text-slate-900">
                                            {user.name || "N/A"}
                                        </td>
                                        <td className="px-5 py-4 text-slate-600">
                                            {user.email}
                                        </td>

                                        <td className="px-5 py-4">
                                            <select
                                                value={user.role}
                                                disabled={updatingId === user._id}
                                                onChange={(e) =>
                                                    handleRoleChange(
                                                        user._id,
                                                        e.target.value as User["role"]
                                                    )
                                                }
                                                className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white capitalize outline-none focus:border-sky-500 disabled:opacity-50"
                                            >
                                                <option value="student">Student</option>
                                                <option value="tutor">Tutor</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </td>

                                        <td className="px-5 py-4 uppercase text-slate-700">
                                            {user.plan || "free"}
                                        </td>
                                        <td className="px-5 py-4 text-slate-600">
                                            {user.createdAt
                                                ? new Date(user.createdAt).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
