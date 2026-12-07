"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { deleteMedia } from "@/lib/actions";
import { formatDate } from "@/lib/site";
import type { MediaItem } from "@/lib/types";
import { Badge, MEDIA_ICON, statusBadge } from "@/components/admin/Badge";
import { EmptyState } from "@/components/admin/EmptyState";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { ListControls } from "@/components/admin/ListControls";

const TABS = [{ key: "all", label: "All" }, { key: "video", label: "Video" }, { key: "audio", label: "Audio" }, { key: "radio", label: "Radio" }];
const SORTS = [
  { key: "newest", label: "Newest first" }, { key: "oldest", label: "Oldest first" },
  { key: "az", label: "Title A to Z" }, { key: "za", label: "Title Z to A" }, { key: "drafts", label: "Drafts first" },
];
const editBtn = "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900";

export function MediaList({ items, initialType }: { items: MediaItem[]; initialType: string }) {
  const [tab, setTab] = useState(TABS.some((t) => t.key === initialType) ? initialType : "all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = items.filter((m) => (tab === "all" || m.type === tab) &&
      (!needle || [m.title, m.station, m.category, m.speaker, m.description].some((v) => (v ?? "").toLowerCase().includes(needle))));
    const by: Record<string, (a: MediaItem, b: MediaItem) => number> = {
      newest: (a, b) => b.created_at.localeCompare(a.created_at),
      oldest: (a, b) => a.created_at.localeCompare(b.created_at),
      az: (a, b) => a.title.localeCompare(b.title),
      za: (a, b) => b.title.localeCompare(a.title),
      drafts: (a, b) => Number(a.published) - Number(b.published) || b.created_at.localeCompare(a.created_at),
    };
    return [...filtered].sort(by[sort]);
  }, [items, tab, q, sort]);

  return (
    <div className="space-y-6">
      <ListControls tabs={TABS} tab={tab} onTab={setTab} q={q} onQ={setQ} sort={sort} onSort={setSort} sortOptions={SORTS} placeholder="Search by title, station, speaker or topic..." shown={list.length} total={items.length} />

      {list.length === 0 ? (
        <EmptyState icon="fa-tower-broadcast" description={items.length === 0 ? "You have not added any lectures or radio programs yet." : "Nothing matches your search or filter."} actionLabel="Add new item" actionHref="/admin/media/new" />
      ) : (
        <>
          <div className="space-y-4 md:hidden">
            {list.map((m) => (
              <div key={m.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2"><Badge variant={m.type} icon={MEDIA_ICON[m.type]}>{m.type}</Badge>{statusBadge(m.published)}</div>
                <div>
                  <h3 className="text-base font-bold text-slate-900"><Link href={`/admin/media/${m.id}/view`} className="hover:text-emerald-800 hover:underline">{m.title}</Link></h3>
                  {m.type === "radio" && m.station && <p className="mt-1 text-xs font-medium text-amber-800"><i className="fa-solid fa-radio mr-1.5" aria-hidden="true" />{m.station}{m.air_date ? ` · ${formatDate(m.air_date)}` : ""}</p>}
                  <p className="mt-1 text-xs text-slate-400">Added {formatDate(m.created_at)}</p>
                </div>
                <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                  <Link href={`/admin/media/${m.id}/view`} className={`${editBtn} flex-1`}><i className="fa-solid fa-eye" aria-hidden="true" /><span>{m.type === "video" ? "Open series" : "View"}</span></Link>
                  <Link href={`/admin/media/${m.id}`} className={editBtn} aria-label={`Edit ${m.title}`}><i className="fa-solid fa-pen" aria-hidden="true" /></Link>
                  <ConfirmDeleteButton itemId={m.id} itemTitle={m.title} action={deleteMedia} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Title</th><th className="px-6 py-4">Type</th><th className="px-6 py-4">Radio details</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Created</th><th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-bold text-slate-900"><Link href={`/admin/media/${m.id}/view`} className="hover:text-emerald-800 hover:underline">{m.title}</Link></td>
                    <td className="px-6 py-4"><Badge variant={m.type} icon={MEDIA_ICON[m.type]}>{m.type}</Badge></td>
                    <td className="px-6 py-4 text-xs text-slate-600">{m.type === "radio" ? <div><span className="font-semibold text-slate-800">{m.station}</span><span className="block text-slate-400">{m.air_date ? formatDate(m.air_date) : ""}</span></div> : <span className="text-slate-400">—</span>}</td>
                    <td className="px-6 py-4">{statusBadge(m.published)}</td>
                    <td className="px-6 py-4 text-xs text-slate-500">{formatDate(m.created_at)}</td>
                    <td className="px-6 py-4"><div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/media/${m.id}/view`} className={editBtn}><i className="fa-solid fa-eye" aria-hidden="true" /><span>{m.type === "video" ? "Open series" : "View"}</span></Link>
                      <Link href={`/admin/media/${m.id}`} className={editBtn}><i className="fa-solid fa-pen" aria-hidden="true" /><span>Edit</span></Link>
                      <ConfirmDeleteButton itemId={m.id} itemTitle={m.title} action={deleteMedia} compact />
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
