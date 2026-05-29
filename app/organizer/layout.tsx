import { DashboardShell } from "@/components/dashboard-shell";
import { BarChart3, CalendarDays, CreditCard, Radio, ReceiptText } from "lucide-react";

const nav = [
  { href: "/organizer", label: "Dashboard", icon: <BarChart3 size={18} /> },
  { href: "/organizer/events", label: "Events", icon: <CalendarDays size={18} /> },
  { href: "/organizer/pos", label: "POS Machines", icon: <CreditCard size={18} /> },
  { href: "/organizer/transactions", label: "Transactions", icon: <ReceiptText size={18} /> },
  { href: "/organizer/bands", label: "Band Management", icon: <Radio size={18} /> }
];

export default function OrganizerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell nav={nav} role="Organizer">
      {children}
    </DashboardShell>
  );
}
