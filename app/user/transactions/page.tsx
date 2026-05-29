import { GlassCard } from "@/components/ui";
import { userPurchases } from "@/lib/mock-data";

export default function UserTransactionsPage() {
  const topups = [
    { id: "TOP-882", amount: "₹2,000", item: "Wallet Topup", qty: "-", event: "Neon Fest", time: "Today 4:50 PM" },
    { id: "TOP-761", amount: "₹1,000", item: "Wallet Topup", qty: "-", event: "Neon Fest", time: "Today 2:20 PM" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">History</p>
        <h1 className="mt-2 text-3xl font-semibold">Topups and purchases</h1>
      </div>
      <GlassCard className="overflow-hidden">
        <div className="border-b border-white/10 p-5"><h2 className="text-xl font-semibold">Topups</h2></div>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-white/45"><tr>{["Transaction ID", "Amount", "Item", "Qty", "Event", "Timestamp"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr></thead>
          <tbody>{topups.map((row) => <tr key={row.id} className="border-t border-white/8 text-white/72"><td className="px-5 py-4 text-white">{row.id}</td><td className="px-5 py-4">{row.amount}</td><td className="px-5 py-4">{row.item}</td><td className="px-5 py-4">{row.qty}</td><td className="px-5 py-4">{row.event}</td><td className="px-5 py-4">{row.time}</td></tr>)}</tbody>
        </table>
      </GlassCard>
      <GlassCard className="overflow-hidden">
        <div className="border-b border-white/10 p-5"><h2 className="text-xl font-semibold">Purchases</h2></div>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-white/45"><tr>{["Transaction ID", "Amount", "Item", "Qty", "Event", "Timestamp"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr></thead>
          <tbody>{userPurchases.map((row) => <tr key={row.id} className="border-t border-white/8 text-white/72"><td className="px-5 py-4 text-white">{row.id}</td><td className="px-5 py-4">{row.coins}</td><td className="px-5 py-4">{row.item}</td><td className="px-5 py-4">{row.qty}</td><td className="px-5 py-4">{row.event}</td><td className="px-5 py-4">{row.time}</td></tr>)}</tbody>
        </table>
      </GlassCard>
    </div>
  );
}
