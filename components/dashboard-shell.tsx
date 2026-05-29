"use client";

import { Logo } from "@/components/logo";
import { PageTransition, smoothEase } from "@/components/motion-primitives";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Moon,
  Settings,
  Sun,
  UserCircle
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";

export function DashboardShell({
  children,
  nav,
  role
}: {
  children: ReactNode;
  nav: { href: string; label: string; icon: ReactNode }[];
  role: "Organizer" | "User";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-bg min-h-screen">
      <header className="sticky top-0 z-40 border-b backdrop-blur-xl" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 82%, transparent)" }}>
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <button className="rounded-md border p-2 text-secondary hover:-translate-y-0.5 hover:text-primary" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }} aria-label="Notifications">
              <Bell size={18} />
            </button>
            <button
              className="relative h-9 w-16 rounded-full border p-1"
              style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <motion.span
                className="absolute top-1 grid h-7 w-7 place-items-center rounded-full"
                style={{ background: "var(--surface-strong)", color: "var(--accent)", boxShadow: "var(--shadow-soft)" }}
                animate={{ x: theme === "light" ? 28 : 0 }}
                transition={{ duration: 0.38, ease: smoothEase }}
              >
                {theme === "light" ? <Sun size={15} /> : <Moon size={15} />}
              </motion.span>
            </button>
            <div className="group relative">
              <button className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm text-secondary hover:text-primary" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
                <UserCircle size={18} />
                {role}
              </button>
              <div className="glass invisible absolute right-0 top-11 w-44 rounded-lg p-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                {([
                  ["Profile", UserCircle],
                  ["Settings", Settings],
                  ["Logout", LogOut]
                ] as [string, LucideIcon][]).map(([label, Icon]) => (
                  <button
                    key={String(label)}
                    type="button"
                    onClick={() => {
                      if (label === "Logout") {
                        router.push("/login");
                      }
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-secondary hover:text-primary"
                    style={{ background: "transparent" }}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="flex">
        <aside
          className={cn(
            "sticky top-16 hidden h-[calc(100vh-4rem)] shrink-0 border-r p-3 backdrop-blur-xl transition-all duration-500 ease-out md:block",
            collapsed ? "w-20" : "w-64"
          )}
          style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg-soft) 76%, transparent)" }}
        >
          <button
            className="mb-4 grid h-9 w-9 place-items-center rounded-md border text-secondary hover:-translate-y-0.5 hover:text-primary"
            style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}
            onClick={() => setCollapsed((value) => !value)}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
          <nav className="space-y-2">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md border px-3 py-3 text-sm transition-all duration-300",
                    active
                      ? "text-primary shadow-glow"
                      : "border-transparent text-secondary hover:text-primary"
                  )}
                  style={active ? { borderColor: "var(--border-strong)", background: "color-mix(in srgb, var(--accent) 11%, transparent)" } : undefined}
                >
                  <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                  <AnimatePresence initial={false}>
                    {!collapsed ? (
                      <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.22, ease: smoothEase }}>
                        {item.label}
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-4 md:p-8">
          <PageTransition key={pathname}>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
