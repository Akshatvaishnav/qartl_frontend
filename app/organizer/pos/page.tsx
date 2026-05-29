import { GlassCard, StatusPill } from "@/components/ui";
import { posMachines } from "@/lib/mock-data";

export default function PosPage() {
  return (
    <GlassCard className="overflow-hidden">
      <div className="border-b border-white/10 p-5">
        <p className="text-sm uppercase tracking-[0.2em] text-mintGlow">POS Machines</p>
        <h1 className="mt-2 text-3xl font-semibold">Device operations</h1>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-white/45">
            <tr>{["POS ID", "Stall Number", "Status", "Event", "Last Active", "Actions"].map((head) => <th key={head} className="px-5 py-3 font-medium">{head}</th>)}</tr>
          </thead>
          <tbody>
            {posMachines.map((row) => (
              <tr key={row.id} className="border-t border-white/8 text-white/72">
                <td className="px-5 py-4 text-white">{row.id}</td>
                <td className="px-5 py-4">{row.stall}</td>
                <td className="px-5 py-4"><StatusPill status={row.status} /></td>
                <td className="px-5 py-4">{row.event}</td>
                <td className="px-5 py-4">{row.lastActive}</td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    {["Edit", "Assign", "Deactivate"].map((action) => <button key={action} className="rounded-md border border-white/10 px-3 py-1.5 text-xs hover:border-cyanGlow/45">{action}</button>)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
