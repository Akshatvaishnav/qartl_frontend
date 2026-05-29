"use client";

import { HeroVisual } from "@/components/hero-visual";
import { Logo } from "@/components/logo";
import { MotionList, Reveal, smoothEase } from "@/components/motion-primitives";
import { ThemeToggle } from "@/components/theme-toggle";
import { GlassCard, SectionHeader } from "@/components/ui";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CreditCard,
  DatabaseZap,
  Fingerprint,
  Globe2,
  LockKeyhole,
  Radio,
  ShieldCheck,
  Store,
  WalletCards,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

const nav = ["Home", "Features", "How It Works", "Why Trust Us", "About", "Contact"];
const features: [string, LucideIcon][] = [
  ["Cashless Payments", CreditCard],
  ["Immutable Ledger", DatabaseZap],
  ["Event Wallet System", WalletCards],
  ["POS Machine Integration", Store],
  ["Live Analytics", BarChart3],
  ["Vendor Management", Building2],
  ["Secure Bands", Radio],
  ["Multi-Event Control", Globe2]
];
const flow = ["User Wallet", "RFID Band", "POS Machine", "Immutable Ledger", "Organizer Dashboard"];
const trustItems: [string, LucideIcon][] = [
  ["Secure Infrastructure", ShieldCheck],
  ["Immutable Transactions", Fingerprint],
  ["Real-Time Monitoring", Zap],
  ["Fraud Prevention", LockKeyhole]
];

export default function LandingPage() {
  return (
    <main className="app-bg overflow-hidden">
      <div className="fixed inset-0 -z-10 panel-grid opacity-35" />
      <header className="sticky top-0 z-50 border-b backdrop-blur-2xl" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 74%, transparent)" }}>
        <nav className="section-shell flex h-20 items-center justify-between gap-4">
          <Logo />
          <div className="hidden items-center gap-7 text-sm text-secondary lg:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="transition hover:text-primary">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/login" className="hidden rounded-md px-4 py-2 text-sm text-secondary hover:text-primary sm:inline-flex">
              Login
            </Link>
            <Link href="/signup" className="glow-button rounded-md px-4 py-2 text-sm font-semibold">
              Signup
            </Link>
            <a href="#contact" className="hidden rounded-md border px-4 py-2 text-sm text-secondary backdrop-blur hover:text-primary md:inline-flex" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
              Contact Sales
            </a>
          </div>
        </nav>
      </header>

      <section id="home" className="section-shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, ease: smoothEase }}>
          <p className="mb-5 inline-flex rounded-full border px-4 py-2 text-sm" style={{ borderColor: "color-mix(in srgb, var(--accent-2) 28%, transparent)", background: "color-mix(in srgb, var(--accent-2) 9%, transparent)", color: "var(--accent-2)" }}>
            Enterprise event transaction infrastructure
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-primary md:text-7xl">
            Immutable Digital Transactions for Events
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">
            Secure cashless payments, smart event analytics, POS integration, and tamper-proof transaction records - all in one platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="glow-button inline-flex items-center gap-2 rounded-md px-6 py-3 font-semibold">
              Get Started <ArrowRight size={18} />
            </Link>
            <a href="#contact" className="inline-flex rounded-md border px-6 py-3 font-semibold text-secondary backdrop-blur hover:-translate-y-0.5 hover:text-primary" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
              Book Demo
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Secure Ledger", "Real-Time Analytics", "Multi-Event Support", "POS Integrated"].map((badge) => (
              <span key={badge} className="rounded-full border px-3 py-2 text-sm text-secondary" style={{ borderColor: "var(--border)", background: "var(--surface-muted)" }}>
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
        <Reveal>
          <HeroVisual />
        </Reveal>
      </section>

      <section id="features" className="section-shell py-24">
        <SectionHeader eyebrow="Platform Features" title="A complete operating layer for premium events" copy="Every transaction, device, band, vendor, and dashboard stays connected through one secure event network." />
        <MotionList className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([label, Icon]) => (
            <motion.div key={label} variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.55, ease: smoothEase }}>
              <GlassCard className="interactive-card group h-full p-5">
                <span className="grid h-12 w-12 place-items-center rounded-md border" style={{ borderColor: "var(--border-strong)", background: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" }}>
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-primary">{label}</h3>
                <p className="mt-3 text-sm leading-6 text-secondary">Built for live operations, audit confidence, and fast organizer decisions.</p>
              </GlassCard>
            </motion.div>
          ))}
        </MotionList>
      </section>

      <Reveal id="how-it-works" className="section-shell py-24">
        <SectionHeader eyebrow="How It Works" title="A transaction pulse from wallet to ledger" copy="QARTL connects the user wallet, RFID band, POS terminal, immutable record, and organizer command center in seconds." />
        <div className="mt-14 overflow-hidden rounded-lg border p-6 panel-grid" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg-soft) 64%, transparent)" }}>
          <div className="relative grid gap-4 lg:grid-cols-5">
            <div className="absolute left-0 top-1/2 hidden h-px w-full overflow-hidden lg:block" style={{ background: "var(--border)" }}>
              <span className="block h-full w-1/4 shadow-glow animate-[pulse-line_4.8s_linear_infinite]" style={{ background: "var(--accent)" }} />
            </div>
            {flow.map((step, index) => (
              <GlassCard key={step} className="relative z-10 p-5 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--accent-2) 30%, transparent)", background: "color-mix(in srgb, var(--accent-2) 10%, transparent)", color: "var(--accent-2)" }}>{index + 1}</span>
                <p className="mt-4 font-semibold text-primary">{step}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </Reveal>

      <section id="why-trust-us" className="section-shell py-24">
        <SectionHeader eyebrow="Why Trust Us" title="Secure infrastructure for high-volume event commerce" />
        <MotionList className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {trustItems.map(([title, Icon]) => (
            <motion.div key={title} variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.55, ease: smoothEase }}>
              <GlassCard className="interactive-card p-6">
                <Icon style={{ color: "var(--accent-2)" }} size={28} />
                <h3 className="mt-5 text-xl font-semibold text-primary">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-secondary">Encrypted wallet records, device verification, and live anomaly visibility.</p>
              </GlassCard>
            </motion.div>
          ))}
        </MotionList>
      </section>

      <Reveal id="about" className="section-shell grid gap-10 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-2)" }}>About QARTL</p>
          <h2 className="text-4xl font-semibold text-primary md:text-5xl">Built for the future of event-tech.</h2>
          <p className="mt-6 text-lg leading-8 text-secondary">
            QARTL exists to help organizers run smarter, safer, and more profitable events by replacing fragmented cash, wallet, POS, and reporting workflows with one immutable transaction platform.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["2026 Launch", "10x Faster Reconciliation", "99.9% Event Uptime"].map((item) => (
            <GlassCard key={item} className="interactive-card p-5">
              <p className="text-2xl font-semibold" style={{ color: "var(--accent)" }}>{item.split(" ")[0]}</p>
              <p className="mt-3 text-sm text-secondary">{item.replace(item.split(" ")[0], "").trim()}</p>
            </GlassCard>
          ))}
        </div>
      </Reveal>

      <section id="contact" className="section-shell grid gap-10 py-24 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-2)" }}>Contact</p>
          <h2 className="text-4xl font-semibold text-primary md:text-5xl">Let&apos;s Build Smarter Events Together</h2>
          <div className="mt-8 space-y-4 text-secondary">
            <p>Email: sales@qartl.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Office: Bengaluru, India</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <GlassCard className="p-6">
            <form className="grid gap-4">
              {["Name", "Company", "Email", "Event Type", "Expected Attendees"].map((label) => (
                <input key={label} placeholder={label} className="field rounded-md px-4 py-3 outline-none" />
              ))}
              <textarea placeholder="Message" rows={4} className="field rounded-md px-4 py-3 outline-none" />
              <button type="button" className="glow-button rounded-md px-5 py-3 font-semibold">
                Submit
              </button>
            </form>
          </GlassCard>
        </Reveal>
      </section>

      <footer className="border-t py-10" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg-soft) 72%, transparent)" }}>
        <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-5 text-sm text-secondary">
            <a href="#features">Features</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">LinkedIn</a>
            <a href="#">X</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
