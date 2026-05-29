import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-lg", className)} {...props} />;
}

export function SectionHeader({
  eyebrow,
  title,
  copy,
  className
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--accent-2)" }}>{eyebrow}</p>
      <h2 className="text-3xl font-semibold leading-tight text-primary md:text-5xl">{title}</h2>
      {copy ? <p className="mt-5 text-base leading-7 text-secondary md:text-lg">{copy}</p> : null}
    </div>
  );
}

export function MetricCard({ label, value, accent }: { label: string; value: string; accent?: ReactNode }) {
  return (
    <GlassCard className="interactive-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-tertiary">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-primary">{value}</p>
        </div>
        <div className="rounded-md border p-2" style={{ borderColor: "var(--border-strong)", background: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" }}>{accent}</div>
      </div>
    </GlassCard>
  );
}

export function StatusPill({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Online: "border-[color:var(--accent-2)]/40 bg-[color:var(--accent-2)]/10 text-[color:var(--accent-2)]",
    Active: "border-[color:var(--accent-2)]/40 bg-[color:var(--accent-2)]/10 text-[color:var(--accent-2)]",
    Maintenance: "border-[color:var(--accent-3)]/40 bg-[color:var(--accent-3)]/10 text-[color:var(--accent-3)]",
    Offline: "border-[color:var(--danger)]/40 bg-[color:var(--danger)]/10 text-[color:var(--danger)]",
    Pending: "border-[color:var(--accent-3)]/40 bg-[color:var(--accent-3)]/10 text-[color:var(--accent-3)]",
    Banned: "border-[color:var(--danger)]/40 bg-[color:var(--danger)]/10 text-[color:var(--danger)]"
  };

  return (
    <span className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", colors[status] ?? colors.Active)}>
      {status}
    </span>
  );
}
