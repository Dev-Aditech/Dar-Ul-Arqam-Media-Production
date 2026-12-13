"use client";
import { useState } from "react";
import { addCategory, deleteCategory, renameCategory } from "@/lib/actions";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";

export type CategoryRow = { id: string; name: string; count: number };

const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900";
const smallBtn = "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900";

export function CategoryManager({ kind, title, hint, unit, rows }: { kind: "book" | "article"; title: string; hint: string; unit: string; rows: CategoryRow[] }) {
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
      <p className="mt-0.5 text-sm text-slate-500">{hint}</p>

      <form action={addCategory} className="mt-5 flex flex-col gap-2 sm:flex-row">
        <input type="hidden" name="kind" value={kind} />
        <label htmlFor={`new-${kind}`} className="sr-only">New category name</label>
        <input id={`new-${kind}`} name="name" required maxLength={60} placeholder="New category name" className={input} />
        <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">
          <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" /><span>Add</span>
        </button>
      </form>

      {rows.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">No categories yet. Add the first one above.</p>
      ) : (
        <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {rows.map((r) => (
            <li key={r.id} className="p-3 sm:p-4">
              {editing === r.id ? (
                <form action={renameCategory} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input type="hidden" name="id" value={r.id} />
                  <label htmlFor={`rename-${r.id}`} className="sr-only">Category name</label>
                  <input id={`rename-${r.id}`} name="name" required maxLength={60} defaultValue={r.name} autoFocus className={input} />
                  <div className="flex gap-2">
                    <button type="submit" className="rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800">Save</button>
                    <button type="button" onClick={() => setEditing(null)} className={smallBtn}>Cancel</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900" dir="auto">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.count} {r.count === 1 ? unit : `${unit}s`}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setEditing(r.id)} className={smallBtn}><i className="fa-solid fa-pen" aria-hidden="true" /><span>Rename</span></button>
                    {r.count > 0 ? (
                      <span title="Rename it or move its items before deleting" className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-400">
                        <i className="fa-solid fa-lock" aria-hidden="true" /><span>In use</span>
                      </span>
                    ) : (
                      <ConfirmDeleteButton itemId={r.id} itemTitle={r.name} action={deleteCategory} compact />
                    )}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
