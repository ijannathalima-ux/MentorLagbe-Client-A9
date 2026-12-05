"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  UserCheck,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";

type SignUpRole = "student" | "tutor";

export default function SignUpPage() {
  const router = useRouter();
  const { theme, mounted } = useTheme();
  const isDark = mounted && theme === "dark";

  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<SignUpRole>("student");
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const validatePassword = (pass: string) => {
    if (pass.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    if (!/[A-Z]/.test(pass)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(pass)) {
      return "Password must contain at least one lowercase letter.";
    }
    return null;
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries()) as {
      name: string;
      email: string;
      password: string;
      image?: string;
    };

    const name = values.name?.trim() || "";
    const email = values.email?.trim().toLowerCase() || "";
    const password = values.password || "";
    const image = values.image?.trim() || "";

    if (!name) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const passErr = validatePassword(password);
    if (passErr) {
      setPasswordError(passErr);
      toast.error(passErr);
      return;
    }

    setPasswordError(null);
    setIsLoading(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        ...(image ? { image } : {}),
        role,
        plan: "free",
      } as Parameters<typeof authClient.signUp.email>[0]);

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      if (data) {
        toast.success("Account created successfully! Please sign in.");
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
              Create Account
            </h1>
          </div>
        </div>

        <p
          style={{ color: isDark ? "#cbd5e1" : "#475569" }}
          className="text-sm mb-6"
        >
          Sign up as a{" "}
          <span style={{ color: isDark ? "#ffffff" : "#1e293b" }} className="font-semibold">
            Student
          </span>{" "}
          or{" "}
          <span style={{ color: isDark ? "#ffffff" : "#1e293b" }} className="font-semibold">
            Tutor
          </span>{" "}
          with the{" "}
          <span style={{ color: isDark ? "#ffffff" : "#1e293b" }} className="font-semibold">
            Free
          </span>{" "}
          plan.
        </p>

        <form onSubmit={handleRegister} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="name"
              style={{ color: isDark ? "#e2e8f0" : "#334155" }}
              className="block text-sm font-medium mb-1.5"
            >
              Full Name
            </label>
            <div className="relative">
              <User
                style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your full name"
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
              htmlFor="image"
              style={{ color: isDark ? "#e2e8f0" : "#334155" }}
              className="block text-sm font-medium mb-1.5"
            >
              Profile Image URL{" "}
              <span style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}>
                (optional)
              </span>
            </label>
            <div className="relative">
              <ImageIcon
                style={{ color: isDark ? "#94a3b8" : "#94a3b8" }}
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="image"
                name="image"
                type="url"
                placeholder="https://example.com/avatar.jpg"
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
                onChange={() => {
                  if (passwordError) setPasswordError(null);
                }}
                placeholder="Min 6 chars, 1 uppercase & 1 lowercase"
                style={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderColor: isDark ? "#334155" : "#cbd5e1",
                  color: isDark ? "#ffffff" : "#0f172a",
                }}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
            {passwordError && (
              <p
                style={{ color: isDark ? "#fda4af" : "#e11d48" }}
                className="mt-1.5 text-xs"
              >
                {passwordError}
              </p>
            )}
          </div>

          <div>
            <span
              style={{ color: isDark ? "#e2e8f0" : "#334155" }}
              className="block text-sm font-medium mb-1.5"
            >
              Select Role
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("student")}
                style={
                  role === "student"
                    ? {
                      backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                      borderColor: isDark ? "#38bdf8" : "#0284c7",
                      color: isDark ? "#7dd3fc" : "#075985",
                    }
                    : {
                      backgroundColor: isDark ? "#1e293b" : "#ffffff",
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                      color: isDark ? "#cbd5e1" : "#475569",
                    }
                }
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("tutor")}
                style={
                  role === "tutor"
                    ? {
                      backgroundColor: isDark ? "#082f49" : "#f0f9ff",
                      borderColor: isDark ? "#38bdf8" : "#0284c7",
                      color: isDark ? "#7dd3fc" : "#075985",
                    }
                    : {
                      backgroundColor: isDark ? "#1e293b" : "#ffffff",
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                      color: isDark ? "#cbd5e1" : "#475569",
                    }
                }
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Tutor</span>
              </button>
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
            <span>{isLoading ? "Creating account..." : "Sign Up"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p
          style={{ color: isDark ? "#cbd5e1" : "#475569" }}
          className="text-sm text-center mt-6"
        >
          Already have an account?{" "}
          <Link
            href="/sign-in"
            style={{ color: isDark ? "#38bdf8" : "#0369a1" }}
            className="font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}