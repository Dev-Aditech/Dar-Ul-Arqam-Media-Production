"use client";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/site";
import { tabsFor } from "@/lib/categories";

export default function StoriesList({ items, categories }: { items: Article[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = items.filter((a) => (cat === "All" || a.category === cat) && `${a.title} ${a.excerpt ?? ""}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", ...tabsFor(categories, items.map((a) => a.category))].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${cat === c ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{c}</button>
          ))}
        </div>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles..." aria-label="Search articles" className="w-full sm:w-72 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {list.map((a) => (
          <Link key={a.id} href={`/stories/${a.slug}`} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">{a.category}</span>
              <span className="text-slate-500">{formatDate(a.published_at)}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{a.title}</h3>
            {a.excerpt && <p className="text-sm text-slate-600">{a.excerpt}</p>}
            <span className="inline-block text-sm font-bold text-emerald-800 pt-1">Read article</span>
          </Link>
        ))}
        {list.length === 0 && <p className="text-slate-500 md:col-span-2 text-center py-10">No articles yet. Check back soon.</p>}
      </div>
    </>
  );
}