"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Sparkles,
  ArrowUpRight,
  BookOpen,
  ShieldCheck,
  Users,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";

const POPULAR_TOPICS: string[] = [
  "Math",
  "Physics",
  "Programming",
  "English",
  "IELTS",
];

export default function Banner() {
  const router = useRouter();
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/tuitions?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/tuitions");
    }
  };

  return (
    <section
      style={{
        backgroundColor: isDark ? "#020617" : "#F4F8FA",
        color: isDark ? "#f8fafc" : "#0F172A",
        borderBottomColor: isDark ? "#1e293b" : "#e2e8f0",
      }}
      className="mentor-banner relative overflow-hidden border-b transition-colors"
    >
      {/* Subtle Dot Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0284C7_1px,transparent_1px)] bg-[length:24px_24px]"
        style={{ opacity: isDark ? 0.12 : 0.06 }}
      />

      {/* Ambient Sky & Teal Light Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          backgroundColor: isDark
            ? "rgba(56, 189, 248, 0.12)"
            : "rgba(2, 132, 199, 0.12)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-96 h-96 rounded-full blur-3xl"
        style={{
          backgroundColor: isDark
            ? "rgba(45, 212, 191, 0.10)"
            : "rgba(13, 148, 136, 0.10)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-left">
            <div
              style={{
                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                borderColor: isDark ? "#0369a1" : "rgba(2, 132, 199, 0.2)",
                color: isDark ? "#7dd3fc" : "#0369A1",
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold shadow-2xs mb-5"
            >
              <Sparkles
                style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                className="w-3.5 h-3.5"
              />
              <span>Modern Tuition &amp; Mentorship Platform</span>
            </div>

            <h1
              style={{ color: isDark ? "#ffffff" : "#0F172A" }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.13]"
            >
              Learn Smarter With{" "}
              <span
                style={{
                  color: isDark ? "#38bdf8" : "#0284C7",
                }}
              >
                Trusted Mentors
              </span>
            </h1>

            <p
              style={{ color: isDark ? "#cbd5e1" : "#475569" }}
              className="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Find structured subject batches and personal mentors tailored to
              your study goals. Compare learning modes, check monthly fees, and
              apply with clarity.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              style={{
                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                borderColor: isDark ? "#334155" : "#e2e8f0",
              }}
              className="mt-7 max-w-xl flex items-center p-1.5 rounded-2xl border shadow-md transition"
            >
              <Search
                style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                className="w-5 h-5 ml-3.5 shrink-0"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subject, class level, or topic..."
                style={{
                  color: isDark ? "#f8fafc" : "#1e293b",
                  backgroundColor: "transparent",
                }}
                className="w-full px-3 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#0284C7",
                  color: "#ffffff",
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl hover:opacity-95 text-sm font-semibold shadow-sm transition shrink-0 cursor-pointer"
              >
                <span>Explore</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            {/* Popular Topics */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span
                style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                className="text-xs font-medium mr-1"
              >
                Trending:
              </span>
              {POPULAR_TOPICS.map((topic) => (
                <Link
                  key={topic}
                  href={`/tuitions?subject=${encodeURIComponent(topic)}`}
                  style={{
                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                    borderColor: isDark ? "#334155" : "#e2e8f0",
                    color: isDark ? "#e2e8f0" : "#334155",
                  }}
                  className="px-3.5 py-1 rounded-full border text-xs font-semibold transition shadow-2xs hover:border-sky-500"
                >
                  {topic}
                </Link>
              ))}
            </div>

            {/* Subtle Trust Strip */}
            <div
              style={{
                borderTopColor: isDark ? "#1e293b" : "#e2e8f0",
                color: isDark ? "#cbd5e1" : "#475569",
              }}
              className="mt-7 pt-5 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  style={{ color: isDark ? "#2dd4bf" : "#0D9488" }}
                  className="w-4 h-4"
                />
                Curated &amp; approved listings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                  className="w-4 h-4"
                />
                Online &amp; offline options
              </span>
            </div>
          </div>

          {/* Right Column: Elevated Overview Card */}
          <div className="lg:col-span-5">
            <div
              style={{
                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                color: isDark ? "#f8fafc" : "#0F172A",
              }}
              className="relative rounded-3xl border p-6 sm:p-7 shadow-xl transition-colors"
            >
              <div
                style={{ borderBottomColor: isDark ? "#1e293b" : "#f1f5f9" }}
                className="flex items-center justify-between gap-3 pb-5 border-b"
              >
                <div>
                  <p
                    style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                    className="text-[11px] font-bold uppercase tracking-widest"
                  >
                    MentorLagbe Overview
                  </p>
                  <h2
                    style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                    className="text-lg font-bold mt-0.5"
                  >
                    Why Learners Choose Us
                  </h2>
                </div>
                <span
                  style={{
                    backgroundColor: isDark ? "#082f49" : "#E0F7FF",
                    color: isDark ? "#7dd3fc" : "#0369A1",
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                >
                  <span
                    style={{ backgroundColor: isDark ? "#38bdf8" : "#0284C7" }}
                    className="w-1.5 h-1.5 rounded-full"
                  />
                  Active Hub
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {/* Item 1 */}
                <div
                  style={{
                    backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                    borderColor: isDark ? "#334155" : "#e2e8f0",
                  }}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl border transition"
                >
                  <div
                    style={{
                      backgroundColor: isDark ? "#082f49" : "#E0F7FF",
                      color: isDark ? "#38bdf8" : "#0284C7",
                    }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                      className="text-sm font-bold"
                    >
                      Structured Subject Batches
                    </h3>
                    <p
                      style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                      className="text-xs mt-0.5 leading-relaxed"
                    >
                      Clear class levels, learning modes, and upfront monthly
                      fees.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div
                  style={{
                    backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                    borderColor: isDark ? "#334155" : "#e2e8f0",
                  }}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl border transition"
                >
                  <div
                    style={{
                      backgroundColor: isDark ? "#042f2e" : "#f0fdfa",
                      color: isDark ? "#2dd4bf" : "#0D9488",
                    }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  >
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                      className="text-sm font-bold"
                    >
                      Role-Based Dashboards
                    </h3>
                    <p
                      style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                      className="text-xs mt-0.5 leading-relaxed"
                    >
                      Focused workspaces tailored for students, tutors, and
                      admins.
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div
                  style={{
                    backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
                    borderColor: isDark ? "#334155" : "#e2e8f0",
                  }}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl border transition"
                >
                  <div
                    style={{
                      backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                      color: isDark ? "#38bdf8" : "#0369A1",
                    }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      style={{ color: isDark ? "#ffffff" : "#0F172A" }}
                      className="text-sm font-bold"
                    >
                      Seamless Application Flow
                    </h3>
                    <p
                      style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                      className="text-xs mt-0.5 leading-relaxed"
                    >
                      Apply to tuitions smoothly and keep track of status updates.
                    </p>
                  </div>
                </div>
              </div>

              <div
                style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
                className="mt-6 pt-4 border-t flex items-center justify-between text-xs"
              >
                <span
                  style={{ color: isDark ? "#cbd5e1" : "#64748b" }}
                  className="font-medium"
                >
                  Start exploring open batches
                </span>
                <Link
                  href="/tuitions"
                  style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
                  className="font-semibold inline-flex items-center gap-1 transition hover:underline"
                >
                  <span>Browse Tuitions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}