import { DashboardShell } from "@/components/dashboard-shell";
import { History, LayoutDashboard, Radio, WalletCards } from "lucide-react";

const nav = [
  { href: "/user", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/user/topup", label: "Topup", icon: <WalletCards size={18} /> },
  { href: "/user/transactions", label: "Transaction History", icon: <History size={18} /> },
  { href: "/user/band", label: "Band", icon: <Radio size={18} /> }
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell nav={nav} role="User">
      {children}
    </DashboardShell>
  );
}
