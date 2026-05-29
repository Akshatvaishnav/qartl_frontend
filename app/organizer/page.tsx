import { RevenueChart } from "@/components/charts";
import { GlassCard, MetricCard } from "@/components/ui";
import { recentTransactions } from "@/lib/mock-data";
import { Activity, CreditCard, IndianRupee, Radio, Store } from "lucide-react";

export default function OrganizerDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Organizer Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold">Neon Fest command center</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total Revenue" value="₹24.8L" accent={<IndianRupee size={20} />} />
        <MetricCard label="Total Stalls" value="68" accent={<Store size={20} />} />
        <MetricCard label="Active Bands" value="12,406" accent={<Radio size={20} />} />
        <MetricCard label="Live Transactions" value="1,842/hr" accent={<Activity size={20} />} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <GlassCard className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Revenue and traffic</h2>
            <CreditCard className="text-cyanGlow" size={22} />
          </div>
          <RevenueChart />
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold">Peak hours</h2>
          <div className="mt-6 space-y-4">
            {["6 PM", "8 PM", "4 PM", "2 PM"].map((time, index) => (
              <div key={time}>
                <div className="mb-2 flex justify-between text-sm text-white/62">
                  <span>{time}</span>
                  <span>{92 - index * 11}% load</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-mintGlow" style={{ width: `${92 - index * 11}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
      <GlassCard className="overflow-hidden">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-xl font-semibold">Recent activity</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-white/45">
              <tr>{["Transaction", "Band", "Amount", "Item", "POS", "Time"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr>
            </thead>
            <tbody>
              {recentTransactions.map((row) => (
                <tr key={row.id} className="border-t border-white/8 text-white/72">
                  <td className="px-5 py-4 text-white">{row.id}</td>
                  <td className="px-5 py-4">{row.band}</td>
                  <td className="px-5 py-4">{row.amount}</td>
                  <td className="px-5 py-4">{row.item}</td>
                  <td className="px-5 py-4">{row.pos}</td>
                  <td className="px-5 py-4">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
