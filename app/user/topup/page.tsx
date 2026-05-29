import { GlassCard } from "@/components/ui";
import { Coins, Smartphone, WalletCards } from "lucide-react";

export default function TopupPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <GlassCard className="relative overflow-hidden p-7">
        <div className="absolute right-6 top-6 grid h-24 w-24 place-items-center rounded-full border border-goldGlow/30 bg-goldGlow/10 text-goldGlow animate-[float_4s_ease-in-out_infinite]">
          <Coins size={42} />
        </div>
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">Topup</p>
        <h1 className="mt-2 max-w-sm text-4xl font-semibold">Load QARTL Coins instantly</h1>
        <div className="mt-12 rounded-lg border border-white/10 bg-white/7 p-5">
          <p className="text-sm text-white/55">Available balance</p>
          <p className="mt-3 text-5xl font-semibold">3,420</p>
          <p className="mt-2 text-white/58">1 QARTL Coin = ₹1</p>
        </div>
      </GlassCard>
      <GlassCard className="p-7">
        <h2 className="text-2xl font-semibold">Choose topup method</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {["UPI", "Google Pay", "PhonePe", "Paytm"].map((method) => (
            <button key={method} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/7 p-4 text-left transition hover:border-cyanGlow/40 hover:bg-cyanGlow/10">
              <Smartphone className="text-cyanGlow" />
              <span className="font-medium">{method}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <input placeholder="Amount in coins" className="rounded-md border border-white/10 bg-white/7 px-4 py-3 outline-none focus:border-cyanGlow/60" />
          <button className="glow-button inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold">
            <WalletCards size={18} /> Topup Wallet
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
