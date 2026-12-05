"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  GraduationCap,
  LayoutDashboard,
  User,
  LogOut,
  ChevronDown,
  Moon,
  Sun,
} from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useTheme } from "@/components/shared/ThemeProvider";

export type UserRole = "student" | "tutor" | "admin";

export interface NavbarUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: UserRole | string | null;
}

interface NavbarProps {
  user?: NavbarUser | null;
  onSignOut?: () => void | Promise<void>;
}

interface NavItem {
  name: string;
  href: string;
}

export default function Navbar({ user: propUser = null, onSignOut }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState<boolean>(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();

  const { data: session, isPending } = authClient.useSession();
  const user = (session?.user as NavbarUser | undefined) ?? propUser;

  const isDark = mounted && theme === "dark";

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const navLinks: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "Browse Tuitions", href: "/tuitions" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
  ];

  const isActive = (href: string): boolean => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const dashboardHref: string =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "tutor"
        ? "/dashboard/tutor"
        : "/dashboard/student";

  const roleBadgeText: string = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "Student";

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: async () => {
            if (onSignOut) {
              await onSignOut();
            }
            toast.success("Signed out successfully.");
            setProfileMenuOpen(false);
            setMobileMenuOpen(false);
            router.push("/sign-in");
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(ctx.error.message || "Could not sign out.");
          },
        },
      });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while signing out.");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${isDark
          ? "bg-slate-900/95 border-slate-800 text-slate-100"
          : "bg-white/95 border-slate-200 text-slate-900"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-[#0284C7] text-white flex items-center justify-center shadow-sm group-hover:bg-[#0369A1] transition">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span
            className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-[#0F172A]"
              }`}
          >
            Mentor<span className={isDark ? "text-sky-400" : "text-[#0284C7]"}>Lagbe</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition ${active
                    ? isDark
                      ? "text-sky-400 font-semibold"
                      : "text-[#0284C7] font-semibold"
                    : isDark
                      ? "text-slate-300 hover:text-sky-400"
                      : "text-slate-600 hover:text-[#0284C7]"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition cursor-pointer ${isDark
                ? "border-slate-700 bg-slate-800 text-amber-300 hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isPending ? (
            <div
              className={`h-9 w-28 rounded-lg animate-pulse ${isDark ? "bg-slate-800" : "bg-slate-100"
                }`}
            />
          ) : !user ? (
            <>
              <Link
                href="/sign-in"
                className={`px-4 py-2 text-sm font-medium transition ${isDark
                    ? "text-slate-200 hover:text-sky-400"
                    : "text-slate-700 hover:text-[#0284C7]"
                  }`}
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0284C7] text-white hover:bg-[#0369A1] transition shadow-sm"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div ref={profileMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className={`flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full border transition cursor-pointer ${isDark
                    ? "border-slate-700 hover:border-sky-500/50 bg-slate-800 text-slate-100"
                    : "border-slate-200 hover:border-[#0284C7]/50 bg-[#F4F8FA] text-slate-800"
                  }`}
                aria-expanded={profileMenuOpen}
                aria-haspopup="true"
              >
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User"}
                    width={28}
                    height={28}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#0284C7] text-white flex items-center justify-center text-xs font-bold">
                    {(user.name || "U").charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-sm font-medium max-w-[110px] truncate">
                  {user.name || "User"}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${isDark
                      ? "bg-sky-950 text-sky-300"
                      : "bg-[#0284C7]/15 text-[#0369A1]"
                    }`}
                >
                  {roleBadgeText}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isDark ? "text-slate-400" : "text-slate-500"
                    } ${profileMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {profileMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-56 rounded-xl border shadow-lg py-1.5 z-50 ${isDark
                      ? "bg-slate-900 border-slate-700 text-slate-100"
                      : "bg-white border-slate-200 text-slate-700"
                    }`}
                >
                  <div
                    className={`px-3.5 py-2 border-b ${isDark ? "border-slate-800" : "border-slate-100"
                      }`}
                  >
                    <p className="text-xs font-semibold truncate">
                      {user.name || "User"}
                    </p>
                    {user.email && (
                      <p
                        className={`text-[11px] truncate ${isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                      >
                        {user.email}
                      </p>
                    )}
                  </div>

                  <Link
                    href={dashboardHref}
                    onClick={() => setProfileMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3.5 py-2 text-sm transition ${isDark
                        ? "text-slate-200 hover:bg-slate-800 hover:text-sky-400"
                        : "text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0369A1]"
                      }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    href="/dashboard/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3.5 py-2 text-sm transition ${isDark
                        ? "text-slate-200 hover:bg-slate-800 hover:text-sky-400"
                        : "text-slate-700 hover:bg-[#E0F7FF] hover:text-[#0369A1]"
                      }`}
                  >
                    <User className="w-4 h-4" />
                    <span>Update Profile</span>
                  </Link>

                  <div
                    className={`my-1 border-t ${isDark ? "border-slate-800" : "border-slate-100"
                      }`}
                  />

                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition cursor-pointer ${isDark
                        ? "text-rose-400 hover:bg-rose-950/40"
                        : "text-rose-600 hover:bg-rose-50"
                      }`}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Right Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition cursor-pointer ${isDark
                ? "border-slate-700 bg-slate-800 text-amber-300 hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg transition ${isDark
                ? "text-slate-200 hover:bg-slate-800"
                : "text-slate-700 hover:bg-slate-100"
              }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 py-4 space-y-3 ${isDark
              ? "bg-slate-900 border-slate-800 text-slate-100"
              : "bg-white border-slate-200 text-slate-800"
            }`}
        >
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${active
                      ? isDark
                        ? "bg-sky-950 text-sky-300 font-semibold"
                        : "bg-[#E0F7FF] text-[#0369A1] font-semibold"
                      : isDark
                        ? "text-slate-200 hover:bg-slate-800"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
