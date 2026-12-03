"use client";
import { useState } from "react";
import Link from "next/link";
import { Bell, User, Menu, X, Brain } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Get initials or first name
  const name = session?.user?.name ?? "User";
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="w-full top-0 sticky z-50 bg-white/80 dark:bg-surface-800/80 backdrop-blur-md border-b border-outline-variant/20 dark:border-surface-700 shadow-sm transition-colors">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Logo / Title */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-glow-brand flex-shrink-0">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg md:text-headline-md font-bold text-primary dark:text-brand-400">
              AI Interview Simulator
            </span>
          </Link>
        </div>

        {/* Center Desktop Links */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-xl text-on-surface-variant dark:text-slate-400 font-medium hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/interview/setup"
            className="px-4 py-2 rounded-xl text-on-surface-variant dark:text-slate-400 font-medium hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 transition-colors"
          >
            New Interview
          </Link>
          <a
            href="#"
            className="px-4 py-2 rounded-xl text-on-surface-variant dark:text-slate-400 font-medium hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 transition-colors"
          >
            How it Works
          </a>
          <a
            href="#"
            className="px-4 py-2 rounded-xl text-on-surface-variant dark:text-slate-400 font-medium hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 transition-colors"
          >
            Pricing
          </a>
        </div>

        {/* Right Section (Controls + Profile) */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button className="p-2 rounded-xl text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 transition-all relative">
            <Bell className="w-4 h-4 text-primary" />
          </Button>

          {/* User profile dropdown / login */}
          {session ? (
            <div className="flex items-center gap-2 pl-3 border-l border-outline-variant/30 dark:border-surface-700">
              {session.user?.image ? (
                <Image
                  src={session.user.image}
                  alt="avatar"
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-primary/20 dark:ring-brand-500/30"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold text-xs">
                  {initials}
                </div>
              )}
              <span className="text-sm text-on-surface-variant dark:text-slate-300 font-medium hidden lg:block">
                {name.split(" ")[0]}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-xs text-red-500 hover:underline ml-1 hidden sm:block"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login">
              <button className="px-5 py-2 bg-primary text-white rounded-full font-medium hover:opacity-90 active:scale-95 transition-all text-sm shadow-md shadow-primary/10">
                Login
              </button>
            </Link>
          )}

          {/* Mobile Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-white hover:bg-surface-container-low dark:hover:bg-surface-700 md:hidden transition-all"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/20 dark:border-surface-700 bg-white dark:bg-surface-800 px-6 py-4 flex flex-col gap-4 shadow-lg animate-fade-in">
          <Link
            href="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant dark:text-slate-300 font-medium py-1.5 hover:text-primary transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/interview/setup"
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant dark:text-slate-300 font-medium py-1.5 hover:text-primary transition-colors"
          >
            New Interview
          </Link>
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant dark:text-slate-300 font-medium py-1.5 hover:text-primary transition-colors"
          >
            How it Works
          </a>
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="text-on-surface-variant dark:text-slate-300 font-medium py-1.5 hover:text-primary transition-colors"
          >
            Pricing
          </a>
          {session && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                signOut({ callbackUrl: "/" });
              }}
              className="text-left text-red-500 font-medium py-1.5 hover:underline"
            >
              Logout ({name})
            </button>
          )}
        </div>
      )}
    </header>
  );
}
