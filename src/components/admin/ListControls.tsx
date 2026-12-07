"use client";

export type Tab = { key: string; label: string };
export type SortOption = { key: string; label: string };

// Tabs + live search + "Sort by" for the admin lists. Results change as you type.
export function ListControls({ tabs, tab, onTab, q, onQ, sort, onSort, sortOptions, placeholder, shown, total }: {
  tabs: Tab[]; tab: string; onTab: (k: string) => void;
  q: string; onQ: (v: string) => void;
  sort: string; onSort: (k: string) => void; sortOptions: SortOption[];
  placeholder: string; shown: number; total: number;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button key={t.key} type="button" onClick={() => onTab(t.key)} aria-pressed={tab === t.key} className={`rounded-xl px-4 py-2 text-xs font-bold transition ${tab === t.key ? "bg-emerald-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{t.label}</button>
        ))}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" aria-hidden="true" />
          <label htmlFor="live-search" className="sr-only">Search</label>
          <input id="live-search" type="search" value={q} onChange={(e) => onQ(e.target.value)} placeholder={placeholder} autoComplete="off" className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-9 text-sm placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900" />
          {q && <button type="button" onClick={() => onQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"><i className="fa-solid fa-circle-xmark" aria-hidden="true" /></button>}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort-by" className="text-xs font-bold text-slate-500">Sort by</label>
          <select id="sort-by" value={sort} onChange={(e) => onSort(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900">
            {sortOptions.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
          </select>
        </div>
      </div>
      <p className="text-xs text-slate-500" aria-live="polite">Showing {shown} of {total}</p>
    </div>
  );
}
