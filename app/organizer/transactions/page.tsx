import { GlassCard } from "@/components/ui";
import { recentTransactions } from "@/lib/mock-data";
import { Download, Search } from "lucide-react";

export default function TransactionsPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Transactions</p>
        <h1 className="mt-2 text-3xl font-semibold">Immutable transaction records</h1>
      </div>
      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-md border border-white/10 bg-white/7 px-3">
            <Search size={18} className="text-cyanGlow" />
            <input placeholder="Search transaction, band, stall, or POS" className="w-full bg-transparent py-3 outline-none" />
          </div>
          <select className="rounded-md border border-white/10 bg-midnight px-4 py-3 outline-none">
            <option>All Events</option>
            <option>Neon Fest</option>
          </select>
          <button className="glow-button inline-flex items-center gap-2 rounded-md px-4 py-3">
            <Download size={18} /> Export CSV/PDF
          </button>
        </div>
      </GlassCard>
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="text-white/45">
              <tr>{["Transaction ID", "Band ID", "Amount", "Ordered Item", "Stall Number", "POS ID", "Event Name", "Timestamp"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr>
            </thead>
            <tbody>
              {[...recentTransactions, ...recentTransactions].map((row, index) => (
                <tr key={`${row.id}-${index}`} className="border-t border-white/8 text-white/72">
                  <td className="px-5 py-4 text-white">{row.id}-{index}</td>
                  <td className="px-5 py-4">{row.band}</td>
                  <td className="px-5 py-4">{row.amount}</td>
                  <td className="px-5 py-4">{row.item}</td>
                  <td className="px-5 py-4">{row.stall}</td>
                  <td className="px-5 py-4">{row.pos}</td>
                  <td className="px-5 py-4">{row.event}</td>
                  <td className="px-5 py-4">2026-05-29 {row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
