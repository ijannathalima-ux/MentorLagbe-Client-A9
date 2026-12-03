
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  BookOpen,
  CheckCircle2,
  Users,
  Crown,
  PlusCircle,
  ListChecks,
  Loader2,
  ArrowRight,
} from "lucide-react";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface DashboardStats {
  totalPosts: number;
  activeApprovedPosts: number;
  totalApplicants: number;
  plan: string;
}

export default function TutorDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchDashboardStats = async () => {
      try {
        if (!SERVER_URL) {
          throw new Error("Server URL is not configured.");
        }

        const { data, error: tokenError } = await authClient.token();

        if (tokenError || !data?.token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(
          `${SERVER_URL}/tutor/dashboard-stats`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.msg || "Failed to load dashboard."
          );
        }

        if (!cancelled) {
          setStats(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboardStats();

    return () => {
      cancelled = true;
    };
  }, []);

  const statCards = [
    {
      title: "Total Tuition Posts",
      value: stats?.totalPosts ?? 0,
      icon: BookOpen,
      description: "All your posted tuitions",
    },
    {
      title: "Active / Approved",
      value: stats?.activeApprovedPosts ?? 0,
      icon: CheckCircle2,
      description: "Currently visible to students",
    },
    {
      title: "Total Applicants",
      value: stats?.totalApplicants ?? 0,
      icon: Users,
      description: "Students who applied to your tuitions",
    },
    {
      title: "Current Plan",
      value: stats?.plan?.toUpperCase() || "FREE",
      icon: Crown,
      description: "Your subscription plan",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 bg-[#F4F8FA]">
        <Loader2 className="animate-spin text-[#0284C7]" size={26} />
        <p className="font-medium text-slate-600">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F4F8FA] p-6">
        <div className="mx-auto max-w-5xl rounded-xl border border-rose-200 bg-rose-50 p-5 text-rose-700">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F8FA] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#0369A1] p-6 text-white shadow-sm sm:p-8">
          <p className="text-sm font-medium text-sky-100">
            Tutor Dashboard
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome Back!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-sky-100">
            Manage your tuition posts, track your activity
            and grow your teaching journey with MentorLagbe.
          </p>

          <Link
            href="/dashboard/tutor/post-tuitions"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0369A1] transition hover:bg-[#E0F7FF]"
          >
            <PlusCircle size={18} />
            Post New Tuition
          </Link>
        </div>

        {/* Statistics Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            A quick summary of your tutor account.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F7FF]">
                    <Icon
                      size={24}
                      className="text-[#0284C7]"
                    />
                  </div>
                </div>

                <p className="mt-5 text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                  {card.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your tuition activities easily.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link
              href="/dashboard/tutor/post-tuitions"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0284C7] hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F7FF]">
                  <PlusCircle
                    size={23}
                    className="text-[#0284C7]"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-[#0F172A]">
                    Post a Tuition
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Create a new tuition listing
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#0284C7]"
              />
            </Link>

            <Link
              href="/dashboard/tutor/my-tuitions"
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0284C7] hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F7FF]">
                  <ListChecks
                    size={23}
                    className="text-[#0284C7]"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-[#0F172A]">
                    My Tuitions
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage your tuition posts
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#0284C7]"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
