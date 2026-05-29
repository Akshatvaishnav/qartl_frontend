import { GlassCard, StatusPill } from "@/components/ui";
import { AlertTriangle, Radio } from "lucide-react";

export default function UserBandPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <GlassCard className="p-7">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Band</p>
            <h1 className="mt-2 text-3xl font-semibold">BND-2048</h1>
          </div>
          <StatusPill status="Active" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ["Assigned event", "Neon Fest"],
            ["Activation date", "2026-05-29"],
            ["Wallet link", "QARTL-USER-1209"],
            ["Status", "Active and verified"]
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-white/10 bg-white/7 p-4">
              <p className="text-sm text-white/48">{label}</p>
              <p className="mt-2 font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </GlassCard>
      <GlassCard className="border-roseSignal/30 p-7">
        <AlertTriangle className="text-roseSignal" size={34} />
        <h2 className="mt-5 text-2xl font-semibold">Emergency deactivation</h2>
        <p className="mt-3 leading-7 text-white/62">Request immediate band deactivation if your band is lost, stolen, or compromised.</p>
        <button className="mt-6 rounded-md border border-roseSignal/40 bg-roseSignal/12 px-5 py-3 font-semibold text-roseSignal">
          Request Band Deactivation
        </button>
        <div className="mt-5 rounded-md border border-white/10 bg-white/7 p-4 text-sm text-white/58">
          Confirmation popup will verify your request before disabling the active band.
        </div>
      </GlassCard>
    </div>
  );
}
