import { GlassCard, StatusPill } from "@/components/ui";
import { CalendarPlus } from "lucide-react";

export default function EventsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Events</p>
          <h1 className="mt-2 text-3xl font-semibold">Live and upcoming events</h1>
        </div>
        <button className="glow-button inline-flex items-center gap-2 rounded-md px-5 py-3 font-semibold">
          <CalendarPlus size={18} /> Add New Event
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          ["Neon Fest", "₹24.8L", "18,200 attendees", "12,406 active bands", "Active"],
          ["Food Expo", "₹8.4L", "6,900 attendees", "4,210 active bands", "Active"],
          ["Creators Summit", "Pending", "12,000 expected", "Zones: A/B/C", "Pending"]
        ].map(([name, revenue, attendees, bands, status]) => (
          <GlassCard key={name} className={`p-5 ${status === "Pending" ? "opacity-60" : ""}`}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-semibold">{name}</h2>
              <StatusPill status={status} />
            </div>
            <div className="mt-5 space-y-3 text-sm text-white/62">
              <p>Revenue: <span className="text-white">{revenue}</span></p>
              <p>{attendees}</p>
              <p>{bands}</p>
            </div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="p-6">
        <h2 className="text-xl font-semibold">New event approval form</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {["Event name", "Date", "Location", "Expected attendees", "Zones / stalls", "Event type"].map((field) => (
            <input key={field} placeholder={field} className="rounded-md border border-white/10 bg-white/7 px-4 py-3 outline-none focus:border-cyanGlow/60" />
          ))}
        </div>
        <button className="mt-5 rounded-md border border-goldGlow/30 bg-goldGlow/10 px-5 py-3 text-goldGlow">Submit for Pending Approval</button>
      </GlassCard>
    </div>
  );
}
