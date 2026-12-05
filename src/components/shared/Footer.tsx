"use client";

import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookSquare, FaGoogle, FaInstagramSquare } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { useTheme } from "@/components/shared/ThemeProvider";

export default function Footer() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    return (
        <footer
            style={{
                backgroundColor: isDark ? "#0f172a" : "#ffffff",
                color: isDark ? "#cbd5e1" : "#475569",
            }}
            className={`border-t mt-auto transition-colors ${isDark ? "border-slate-800" : "border-slate-200"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand & Tagline */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-[#0284C7] text-white flex items-center justify-center shadow-sm">
                                <GraduationCap className="w-5 h-5" />
                            </div>
                            <span
                                style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                                className="text-xl font-bold tracking-tight"
                            >
                                Mentor
                                <span style={{ color: isDark ? "#38bdf8" : "#0284C7" }}>
                                    Lagbe
                                </span>
                            </span>
                        </Link>

                        <p
                            style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                            className="text-sm leading-relaxed"
                        >
                            Connecting learners with verified tutors, structured subject
                            batches, and guided 1-on-1 mentorship.
                        </p>

                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href="https://facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${isDark
                                        ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-sky-400"
                                        : "bg-[#F4F8FA] border-slate-200 text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0284C7]"
                                    }`}
                            >
                                <FaFacebookSquare size={18} />
                            </a>

                            <a
                                href="https://instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${isDark
                                        ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-sky-400"
                                        : "bg-[#F4F8FA] border-slate-200 text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0284C7]"
                                    }`}
                            >
                                <FaInstagramSquare size={18} />
                            </a>

                            <a
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${isDark
                                        ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-sky-400"
                                        : "bg-[#F4F8FA] border-slate-200 text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0284C7]"
                                    }`}
                            >
                                <IoLogoLinkedin size={18} />
                            </a>

                            <a
                                href="https://twitter.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="X"
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${isDark
                                        ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-sky-400"
                                        : "bg-[#F4F8FA] border-slate-200 text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0284C7]"
                                    }`}
                            >
                                <FaXTwitter size={18} />
                            </a>

                            <a
                                href="https://google.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Google"
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition ${isDark
                                        ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-sky-400"
                                        : "bg-[#F4F8FA] border-slate-200 text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0284C7]"
                                    }`}
                            >
                                <FaGoogle size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-sm font-semibold uppercase tracking-wider mb-4"
                        >
                            Quick Links
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link
                                    href="/"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/tuitions"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Browse Tuitions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/pricing"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Pricing Plans
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/#how-it-works"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    How It Works
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Account & Portals */}
                    <div>
                        <h3
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-sm font-semibold uppercase tracking-wider mb-4"
                        >
                            Portals
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link
                                    href="/sign-in"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/sign-up"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Create Account
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard/profile"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] dark:hover:text-sky-400 transition"
                                >
                                    Update Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3
                            style={{ color: isDark ? "#ffffff" : "#0f172a" }}
                            className="text-sm font-semibold uppercase tracking-wider mb-4"
                        >
                            Contact Us
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2.5">
                                <MapPin
                                    className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? "text-sky-400" : "text-[#0284C7]"
                                        }`}
                                />
                                <span style={{ color: isDark ? "#cbd5e1" : "#475569" }}>
                                    Chattogram, Bangladesh
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail
                                    className={`w-4 h-4 shrink-0 ${isDark ? "text-sky-400" : "text-[#0284C7]"
                                        }`}
                                />
                                <a
                                    href="mailto:support@mentorlagbe.com"
                                    style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                                    className="hover:text-[#0284C7] transition"
                                >
                                    support@mentorlagbe.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone
                                    className={`w-4 h-4 shrink-0 ${isDark ? "text-sky-400" : "text-[#0284C7]"
                                        }`}
                                />
                                <span style={{ color: isDark ? "#cbd5e1" : "#475569" }}>
                                    +880 1800-000000
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright */}
                <div
                    style={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    className={`mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${isDark ? "border-slate-800" : "border-slate-200"
                        }`}
                >
                    <p>&copy; 2026 MentorLagbe. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}