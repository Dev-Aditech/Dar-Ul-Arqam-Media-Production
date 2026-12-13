"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Book } from "@/lib/types";
import { driveDownload, driveFileId } from "@/lib/site";
import { tabsFor } from "@/lib/categories";
import BookCover from "@/components/BookCover";

export default function BookGrid({ books, categories }: { books: Book[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  // Only show category tabs that actually have books
  const tabs = useMemo(() => ["All", ...tabsFor(categories, books.map((b) => b.category))], [books, categories]);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return books.filter((b) => (cat === "All" || b.category === cat) && (!needle || `${b.title} ${b.author ?? ""} ${b.description ?? ""}`.toLowerCase().includes(needle)));
  }, [books, cat, q]);

  if (books.length === 0) return <p className="py-16 text-center text-slate-500">Books are coming soon, in shaa Allah.</p>;

  return (
    <>
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="relative w-full max-w-md">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true" />
          <label htmlFor="book-search" className="sr-only">Search books</label>
          <input id="book-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title or author..." className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {tabs.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${cat === c ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((b) => {
          const id = driveFileId(b.url);
          return (
            <article key={b.id} className="flex flex-col">
              <Link href={`/library/${b.id}`} className="group block">
                <BookCover url={b.url} title={b.title} className="aspect-[3/4] rounded-xl shadow-md ring-1 ring-slate-200 transition-all group-hover:-translate-y-1 group-hover:shadow-xl" />
                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-amber-700">{b.category}</p>
                <h2 className="line-clamp-2 font-bold leading-snug text-slate-900 group-hover:text-emerald-800" dir="auto">{b.title}</h2>
                {b.author && <p className="mt-0.5 line-clamp-1 text-sm text-slate-500" dir="auto">{b.author}</p>}
              </Link>
              <div className="mt-3 flex gap-2">
                <Link href={`/library/${b.id}`} className="flex-1 rounded-lg bg-emerald-800 px-3 py-2 text-center text-xs font-bold text-white transition hover:bg-emerald-900"><i className="fa-solid fa-book-open mr-1.5" aria-hidden="true" />Read</Link>
                {id && <a href={driveDownload(id)} target="_blank" rel="noopener noreferrer" aria-label={`Download ${b.title}`} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"><i className="fa-solid fa-download" aria-hidden="true" /></a>}
              </div>
            </article>
          );
        })}
        {list.length === 0 && <p className="col-span-full py-10 text-center text-slate-500">No books match your search.</p>}
      </div>
    </>
  );
}
