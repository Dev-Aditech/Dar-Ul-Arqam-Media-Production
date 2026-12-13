"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { deleteArticle } from "@/lib/actions";
import { formatDate } from "@/lib/site";
import type { Article } from "@/lib/types";
import { Badge, statusBadge } from "@/components/admin/Badge";
import { EmptyState } from "@/components/admin/EmptyState";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { ListControls } from "@/components/admin/ListControls";
import { mergeCategories } from "@/lib/categories";

const SORTS = [
  { key: "newest", label: "Newest first" }, { key: "oldest", label: "Oldest first" },
  { key: "az", label: "Title A to Z" }, { key: "za", label: "Title Z to A" }, { key: "drafts", label: "Drafts first" },
];
const editBtn = "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900";
const variant = (a: Article) => (a.category === "Hadith" ? "hadith" : "story") as "hadith" | "story";

export function ArticleList({ items, initialCategory, categories }: { items: Article[]; initialCategory: string; categories: string[] }) {
  const tabs = useMemo(() => [{ key: "All", label: "All" }, ...mergeCategories(categories, items.map((a) => a.category)).map((c) => ({ key: c, label: c }))], [categories, items]);
  const [tab, setTab] = useState(tabs.some((t) => t.key === initialCategory) ? initialCategory : "All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = items.filter((a) => (tab === "All" || a.category === tab) && (!needle || [a.title, a.excerpt, a.body].some((v) => (v ?? "").toLowerCase().includes(needle))));
    const by: Record<string, (a: Article, b: Article) => number> = {
      newest: (a, b) => b.published_at.localeCompare(a.published_at),
      oldest: (a, b) => a.published_at.localeCompare(b.published_at),
      az: (a, b) => a.title.localeCompare(b.title),
      za: (a, b) => b.title.localeCompare(a.title),
      drafts: (a, b) => Number(a.published) - Number(b.published) || b.published_at.localeCompare(a.published_at),
    };
    return [...filtered].sort(by[sort]);
  }, [items, tab, q, sort]);

  return (
    <div className="space-y-6">
      <ListControls tabs={tabs} tab={tab} onTab={setTab} q={q} onQ={setQ} sort={sort} onSort={setSort} sortOptions={SORTS} placeholder="Search by title or text..." shown={list.length} total={items.length} />

      {list.length === 0 ? (
        <EmptyState icon="fa-book-open" description={items.length === 0 ? "You have not written any articles yet." : "No articles match your search."} actionLabel="Write an article" actionHref="/admin/articles/new" />
      ) : (
        <>
          <div className="space-y-4 md:hidden">
            {list.map((a) => (
              <div key={a.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2"><Badge variant={variant(a)}>{a.category}</Badge>{statusBadge(a.published)}</div>
                <div><h3 className="text-base font-bold text-slate-900">{a.title}</h3><p className="mt-1 text-xs text-slate-400">Date: {formatDate(a.published_at)}</p></div>
                <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                  <Link href={`/admin/articles/${a.id}`} className={`${editBtn} flex-1`}><i className="fa-solid fa-pen" aria-hidden="true" /><span>Edit</span></Link>
                  <ConfirmDeleteButton itemId={a.id} itemTitle={a.title} action={deleteArticle} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Title</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Date</th><th className="px-6 py-4">Status</th><th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4 font-bold text-slate-900">{a.title}</td>
                    <td className="px-6 py-4"><Badge variant={variant(a)}>{a.category}</Badge></td>
                    <td className="px-6 py-4 text-xs text-slate-500">{formatDate(a.published_at)}</td>
                    <td className="px-6 py-4">{statusBadge(a.published)}</td>
                    <td className="px-6 py-4"><div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/articles/${a.id}`} className={editBtn}><i className="fa-solid fa-pen" aria-hidden="true" /><span>Edit</span></Link>
                      <ConfirmDeleteButton itemId={a.id} itemTitle={a.title} action={deleteArticle} compact />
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
