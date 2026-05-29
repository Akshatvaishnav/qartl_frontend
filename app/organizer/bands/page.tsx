import { GlassCard, StatusPill } from "@/components/ui";
import { Ban, Plus, Radio, ShieldOff } from "lucide-react";

export default function BandsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Band Management</p>
          <h1 className="mt-2 text-3xl font-semibold">Secure band control</h1>
        </div>
        <button className="glow-button inline-flex items-center gap-2 rounded-md px-5 py-3 font-semibold"><Plus size={18} /> Assign New Band</button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          ["BND-2048", "Aarav Mehta", "Neon Fest", "Today 4:02 PM", "Active"],
          ["BND-1681", "Diya Rao", "Neon Fest", "Today 2:14 PM", "Active"],
          ["BND-4550", "Unlinked", "Food Expo", "Yesterday 8:22 PM", "Banned"]
        ].map(([id, user, event, time, status]) => (
          <GlassCard key={id} className="p-5">
            <div className="flex items-start justify-between">
              <Radio className="text-cyanGlow" />
              <StatusPill status={status} />
            </div>
            <h2 className="mt-5 text-xl font-semibold">{id}</h2>
            <div className="mt-4 space-y-2 text-sm text-white/62">
              <p>User linked: <span className="text-white">{user}</span></p>
              <p>Event linked: <span className="text-white">{event}</span></p>
              <p>Activation: <span className="text-white">{time}</span></p>
            </div>
            <div className="mt-5 flex gap-2">
              <button className="rounded-md border border-goldGlow/30 px-3 py-2 text-sm text-goldGlow"><ShieldOff size={15} className="mr-1 inline" /> Deactivate</button>
              <button className="rounded-md border border-roseSignal/30 px-3 py-2 text-sm text-roseSignal"><Ban size={15} className="mr-1 inline" /> Ban</button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
