"use client";

import Link from "next/link";
import { Compass, Home, Search, ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/shared/ThemeProvider";

export default function NotFound() {
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <section
      style={{
        backgroundColor: isDark ? "#020617" : "#F4F8FA",
        color: isDark ? "#f8fafc" : "#0F172A",
      }}
      className="relative overflow-hidden min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{
          backgroundColor: isDark
            ? "rgba(56, 189, 248, 0.12)"
            : "rgba(2, 132, 199, 0.10)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{
          backgroundColor: isDark
            ? "rgba(45, 212, 191, 0.10)"
            : "rgba(13, 148, 136, 0.10)",
        }}
      />

      <div
        style={{
          backgroundColor: isDark ? "#0f172a" : "rgba(255, 255, 255, 0.95)",
          borderColor: isDark ? "#1e293b" : "#e2e8f0",
        }}
        className="relative max-w-lg w-full text-center backdrop-blur-sm border rounded-3xl p-8 sm:p-10 shadow-lg transition-colors"
      >
        <div
          style={{
            backgroundColor: isDark ? "#082f49" : "#E0F7FF",
            color: isDark ? "#38bdf8" : "#0284C7",
          }}
          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-5"
        >
          <Compass className="w-7 h-7" />
        </div>

        <p
          style={{ color: isDark ? "#38bdf8" : "#0284C7" }}
          className="text-5xl sm:text-6xl font-extrabold tracking-tight"
        >
          404
        </p>

        <h1
          style={{ color: isDark ? "#ffffff" : "#0F172A" }}
          className="text-2xl sm:text-3xl font-bold mt-2"
        >
          Page Not Found
        </h1>

        <p
          style={{ color: isDark ? "#cbd5e1" : "#475569" }}
          className="text-sm sm:text-base mt-3 leading-relaxed"
        >
          The page or tuition route you are looking for might have been moved,
          removed, or never existed.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            style={{
              backgroundColor: "#0284C7",
              color: "#ffffff",
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl hover:opacity-95 text-sm font-semibold transition shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/tuitions"
            style={{
              backgroundColor: isDark ? "#1e293b" : "#F4F8FA",
              color: isDark ? "#7dd3fc" : "#0369A1",
              borderColor: isDark ? "#334155" : "#e2e8f0",
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition hover:border-sky-500"
          >
            <Search className="w-4 h-4" />
            <span>Browse Tuitions</span>
          </Link>
        </div>

        <div
          style={{ borderTopColor: isDark ? "#1e293b" : "#f1f5f9" }}
          className="mt-6 pt-5 border-t"
        >
          <Link
            href="/dashboard"
            style={{ color: isDark ? "#94a3b8" : "#64748b" }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </div>
    </section>
  );
}