"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { deleteBook } from "@/lib/actions";
import { driveFileId, driveOpen, formatDate } from "@/lib/site";
import { mergeCategories } from "@/lib/categories";
import type { Book } from "@/lib/types";
import { statusBadge } from "@/components/admin/Badge";
import { EmptyState } from "@/components/admin/EmptyState";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { ListControls } from "@/components/admin/ListControls";
import BookCover from "@/components/BookCover";

const SORTS = [
  { key: "newest", label: "Newest first" }, { key: "oldest", label: "Oldest first" },
  { key: "az", label: "Title A to Z" }, { key: "za", label: "Title Z to A" }, { key: "drafts", label: "Drafts first" },
];
const btn = "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900";

export function BookList({ items, categories }: { items: Book[]; categories: string[] }) {
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest");

  const tabs = useMemo(() => [{ key: "All", label: "All" }, ...mergeCategories(categories, items.map((b) => b.category)).map((c) => ({ key: c, label: c }))], [categories, items]);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = items.filter((b) => (tab === "All" || b.category === tab) && (!needle || [b.title, b.author, b.category, b.description].some((v) => (v ?? "").toLowerCase().includes(needle))));
    const by: Record<string, (a: Book, b: Book) => number> = {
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
      <ListControls tabs={tabs} tab={tab} onTab={setTab} q={q} onQ={setQ} sort={sort} onSort={setSort} sortOptions={SORTS} placeholder="Search by title, author or category..." shown={list.length} total={items.length} />

      {list.length === 0 ? (
        <EmptyState icon="fa-book" description={items.length === 0 ? "You have not added any books yet." : "No books match your search or filter."} actionLabel="Add a book" actionHref="/admin/books/new" />
      ) : (
        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {list.map((b) => {
            const id = driveFileId(b.url);
            return (
              <div key={b.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <BookCover url={b.url} title={b.title} className="h-24 w-[4.5rem] shrink-0 rounded-lg ring-1 ring-slate-200" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900" dir="auto">{b.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{[b.author, b.category].filter(Boolean).join(" · ")}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">{statusBadge(b.published)}<span className="text-xs text-slate-400">Added {formatDate(b.created_at)}</span></div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {id && <a href={driveOpen(id)} target="_blank" rel="noopener noreferrer" className={btn}><i className="fa-brands fa-google-drive" aria-hidden="true" /><span>Open file</span></a>}
                  <Link href={`/admin/books/${b.id}`} className={btn}><i className="fa-solid fa-pen" aria-hidden="true" /><span>Edit</span></Link>
                  <ConfirmDeleteButton itemId={b.id} itemTitle={b.title} action={deleteBook} compact />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
