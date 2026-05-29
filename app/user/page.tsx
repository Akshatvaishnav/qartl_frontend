import { GlassCard, MetricCard } from "@/components/ui";
import { userPurchases } from "@/lib/mock-data";
import { CalendarDays, Coins, ReceiptText, WalletCards } from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">User Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold">Your QARTL wallet</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total QARTL Coins" value="3,420" accent={<Coins size={20} />} />
        <MetricCard label="Total Expenses" value="1,286" accent={<ReceiptText size={20} />} />
        <MetricCard label="Active Event" value="Neon Fest" accent={<CalendarDays size={20} />} />
        <MetricCard label="Recent Transactions" value="18" accent={<WalletCards size={20} />} />
      </div>
      <GlassCard className="overflow-hidden">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-xl font-semibold">Expense history</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-white/45">
              <tr>{["Item", "Qty", "Coins Spent", "Event", "Timestamp"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr>
            </thead>
            <tbody>
              {userPurchases.map((row) => (
                <tr key={row.id} className="border-t border-white/8 text-white/72">
                  <td className="px-5 py-4 text-white">{row.item}</td>
                  <td className="px-5 py-4">{row.qty}</td>
                  <td className="px-5 py-4">{row.coins}</td>
                  <td className="px-5 py-4">{row.event}</td>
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
