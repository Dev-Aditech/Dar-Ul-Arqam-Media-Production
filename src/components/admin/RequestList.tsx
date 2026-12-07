"use client";
import { useMemo, useState } from "react";
import { deleteRequest, setRequestStatus } from "@/lib/actions";
import { dateTime, waNumber } from "@/lib/format";
import type { ServiceRequest } from "@/lib/types";
import { Badge } from "@/components/admin/Badge";
import { EmptyState } from "@/components/admin/EmptyState";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { ListControls } from "@/components/admin/ListControls";

const TABS = [{ key: "all", label: "All" }, { key: "new", label: "New" }, { key: "contacted", label: "Contacted" }, { key: "done", label: "Done" }];
const SORTS = [{ key: "newest", label: "Newest first" }, { key: "oldest", label: "Oldest first" }, { key: "name", label: "Name A to Z" }, { key: "new", label: "New first" }];

export function RequestList({ items, initialStatus }: { items: ServiceRequest[]; initialStatus: string }) {
  const [tab, setTab] = useState(TABS.some((t) => t.key === initialStatus) ? initialStatus : "all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = items.filter((r) => (tab === "all" || r.status === tab) && (!needle || [r.name, r.phone, r.service, r.message].some((v) => (v ?? "").toLowerCase().includes(needle))));
    const rank = { new: 0, contacted: 1, done: 2 } as const;
    const by: Record<string, (a: ServiceRequest, b: ServiceRequest) => number> = {
      newest: (a, b) => b.created_at.localeCompare(a.created_at),
      oldest: (a, b) => a.created_at.localeCompare(b.created_at),
      name: (a, b) => a.name.localeCompare(b.name),
      new: (a, b) => rank[a.status] - rank[b.status] || b.created_at.localeCompare(a.created_at),
    };
    return [...filtered].sort(by[sort]);
  }, [items, tab, q, sort]);

  return (
    <div className="space-y-6">
      <ListControls tabs={TABS} tab={tab} onTab={setTab} q={q} onQ={setQ} sort={sort} onSort={setSort} sortOptions={SORTS} placeholder="Search by name, phone, service or message..." shown={list.length} total={items.length} />

      {list.length === 0 ? (
        <EmptyState icon="fa-inbox" description={items.length === 0 ? "No requests have arrived yet." : "No requests match your search or filter."} />
      ) : (
        <div className="space-y-4">
          {list.map((r) => (
            <article key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5"><h3 className="text-base font-extrabold text-slate-900">{r.name}</h3><Badge variant={r.status}>{r.status}</Badge></div>
                  {r.service && <p className="mt-1 text-xs font-semibold text-emerald-800">{r.service}</p>}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-emerald-900 hover:underline"><i className="fa-solid fa-phone text-[11px] text-emerald-800" aria-hidden="true" /><span>{r.phone}</span></a>
                    <span><i className="fa-regular fa-clock mr-1" aria-hidden="true" />{dateTime(r.created_at)}</span>
                  </div>
                </div>
                <form action={setRequestStatus} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={r.id} />
                  <label htmlFor={`status-${r.id}`} className="text-xs font-bold text-slate-500">Status:</label>
                  <select id={`status-${r.id}`} name="status" defaultValue={r.status} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900">
                    <option value="new">New</option><option value="contacted">Contacted</option><option value="done">Done</option>
                  </select>
                  <button type="submit" className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200">Update</button>
                </form>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700">{r.message}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <a href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2"><i className="fa-brands fa-whatsapp text-sm text-amber-400" aria-hidden="true" /><span>Reply on WhatsApp</span></a>
                <ConfirmDeleteButton itemId={r.id} itemTitle={r.name} action={deleteRequest} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
