import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="QARTL home">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg border shadow-glow" style={{ borderColor: "var(--border-strong)", background: "color-mix(in srgb, var(--accent) 10%, transparent)" }}>
        <span className="absolute h-5 w-5 rounded-md border animate-[rotate-slow_10s_linear_infinite]" style={{ borderColor: "var(--accent-2)" }} />
        <span className="h-2.5 w-2.5 rounded-full shadow-mint" style={{ background: "var(--accent-2)" }} />
      </span>
      <span className="text-lg font-semibold tracking-[0.18em] text-primary">QARTL</span>
    </Link>
  );
}
