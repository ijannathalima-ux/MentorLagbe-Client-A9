"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import { GraduationCap, Mail, Lock, ArrowRight } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      if (data) {
        toast.success("Signed in successfully!");
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      style={{
        backgroundColor: isDark ? "#020617" : "#f8fafc",
        color: isDark ? "#f8fafc" : "#0f172a",
      }}
      className="min-h-screen flex items-center justify-center px-4 py-12 transition-colors"
    >
      <div
        style={{
          backgroundColor: isDark ? "#0f172a" : "#ffffff",
          borderColor: isDark ? "#1e293b" : "#e2e8f0",
        }}
        className="w-full max-w-md border rounded-2xl p-6 sm:p-8 shadow-sm transition-colors"
      >
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-sky-700 text-white flex items-center justify-center shadow-xs">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <p
              style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
              className="text-xs font-semibold uppercase tracking-wider"
            >
              MentorLagbe
            </p>
            <h1
              style={{ color: isDark ? "#ffffff" : "#0f172a" }}
              className="text-2xl font-bold"
            >
              Sign In
            </h1>
          </div>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="email"
              style={{ color: isDark ? "#e2e8f0" : "#334155" }}
              className="block text-sm font-medium mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderColor: isDark ? "#334155" : "#cbd5e1",
                  color: isDark ? "#ffffff" : "#0f172a",
                }}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              style={{ color: isDark ? "#e2e8f0" : "#334155" }}
              className="block text-sm font-medium mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderColor: isDark ? "#334155" : "#cbd5e1",
                  color: isDark ? "#ffffff" : "#0f172a",
                }}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              backgroundColor: isDark ? "#0284c7" : "#0f172a",
              color: "#ffffff",
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl hover:opacity-95 disabled:opacity-60 text-sm font-medium transition-colors cursor-pointer"
          >
            <span>{isLoading ? "Signing in..." : "Sign In"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p
          style={{ color: isDark ? "#cbd5e1" : "#475569" }}
          className="text-sm text-center mt-6"
        >
          New to MentorLagbe?{" "}
          <Link
            href="/sign-up"
            style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
            className="font-semibold hover:underline"
          >
            Create an Account
          </Link>
        </p>
      </div>
    </section>
  );
}