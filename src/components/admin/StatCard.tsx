import Link from "next/link";

export function StatCard({ label, value, icon, href, highlight = false, subtitle }: {
  label: string; value: number; icon: string; href: string; highlight?: boolean; subtitle?: string;
}) {
  return (
    <Link href={href} className={`group block rounded-2xl border p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-900 ${highlight ? "border-amber-300 bg-amber-50" : "border-slate-200 bg-white"}`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${highlight ? "bg-amber-400 text-emerald-950" : "bg-emerald-50 text-emerald-800"}`}>
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
      </div>
      <p className="mt-4 text-3xl font-black text-slate-900">{value}</p>
      <p className="text-sm font-semibold text-slate-600">{label}</p>
      {subtitle && <p className={`mt-1 text-xs font-bold ${highlight ? "text-amber-800" : "text-slate-400"}`}>{subtitle}</p>}
    </Link>
  );
}
