"use client";

import { Logo } from "@/components/logo";
import { PageTransition } from "@/components/motion-primitives";
import { ThemeToggle } from "@/components/theme-toggle";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/utils";
import { LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const [role, setRole] = useState<"User" | "Organizer">("User");
  const signup = mode === "signup";

  return (
    <div className="app-bg relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      <div className="absolute left-1/4 top-12 h-72 w-72 rounded-full blur-3xl" style={{ background: "color-mix(in srgb, var(--accent) 13%, transparent)" }} />
      <div className="absolute bottom-16 right-1/4 h-72 w-72 rounded-full blur-3xl" style={{ background: "color-mix(in srgb, var(--accent-2) 11%, transparent)" }} />
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <PageTransition className="w-full max-w-md">
      <GlassCard className="relative p-7">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-semibold text-primary">{signup ? "Create User Account" : "Secure Login"}</h1>
          <p className="mt-2 text-sm leading-6 text-secondary">
            {signup
              ? "Public signups are created as User accounts. Organizer access is issued by QARTL."
              : "Choose your access type to continue into the correct dashboard."}
          </p>
        </div>
        {!signup ? (
          <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg border p-1" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
            {(["User", "Organizer"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition",
                  role === item ? "text-primary shadow-glow" : "text-secondary hover:text-primary"
                )}
                style={role === item ? { background: "color-mix(in srgb, var(--accent) 12%, transparent)" } : undefined}
              >
                {item} Login
              </button>
            ))}
          </div>
        ) : null}
        <form className="space-y-4">
          {signup ? (
            <label className="block">
              <span className="mb-2 block text-sm text-secondary">Full name</span>
              <div className="field flex items-center gap-3 rounded-md px-3">
                <UserRound size={18} style={{ color: "var(--accent)" }} />
                <input className="w-full bg-transparent py-3 outline-none" placeholder="Aarav Mehta" />
              </div>
            </label>
          ) : null}
          <label className="block">
            <span className="mb-2 block text-sm text-secondary">Email</span>
            <div className="field flex items-center gap-3 rounded-md px-3">
              <Mail size={18} style={{ color: "var(--accent)" }} />
              <input type="email" className="w-full bg-transparent py-3 outline-none" placeholder="you@company.com" />
            </div>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm text-secondary">Password</span>
            <div className="field flex items-center gap-3 rounded-md px-3">
              <LockKeyhole size={18} style={{ color: "var(--accent)" }} />
              <input type="password" className="w-full bg-transparent py-3 outline-none" placeholder="••••••••" />
            </div>
          </label>
          <Link href={role === "Organizer" && !signup ? "/organizer" : "/user"} className="glow-button flex w-full justify-center rounded-md px-5 py-3 font-semibold">
            {signup ? "Signup as User" : `Login as ${role}`}
          </Link>
        </form>
        <div className="mt-6 rounded-md border p-3 text-sm text-secondary" style={{ borderColor: "color-mix(in srgb, var(--accent-2) 20%, transparent)", background: "color-mix(in srgb, var(--accent-2) 7%, transparent)" }}>
          <div className="mb-1 flex items-center gap-2 font-medium" style={{ color: "var(--accent-2)" }}>
            <ShieldCheck size={16} />
            Role policy
          </div>
          Master Admin is controlled only by QARTL and is not available through public signup.
        </div>
        <p className="mt-6 text-center text-sm text-secondary">
          {signup ? "Already registered?" : "New to QARTL?"}{" "}
          <Link href={signup ? "/login" : "/signup"} style={{ color: "var(--accent)" }}>
            {signup ? "Login" : "Signup"}
          </Link>
        </p>
      </GlassCard>
      </PageTransition>
    </div>
  );
}
