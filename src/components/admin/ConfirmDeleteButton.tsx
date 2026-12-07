"use client";
import { useState } from "react";

export function ConfirmDeleteButton({ itemId, itemTitle, action, compact = false }: {
  itemId: string; itemTitle: string; action: (formData: FormData) => void | Promise<void>; compact?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Delete ${itemTitle}`}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/60 font-semibold text-rose-700 transition hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600 focus:ring-offset-1 ${compact ? "px-3 py-2 text-xs" : "px-3.5 py-2 text-xs"}`}>
        <i className="fa-solid fa-trash-can" aria-hidden="true" /><span>Delete</span>
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-labelledby={`delete-${itemId}`} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700"><i className="fa-solid fa-triangle-exclamation text-lg" aria-hidden="true" /></div>
              <div>
                <h3 id={`delete-${itemId}`} className="text-base font-bold text-slate-900">Delete this item?</h3>
                <p className="mt-1.5 text-sm text-slate-600">Are you sure you want to delete <span className="font-semibold text-slate-900">&ldquo;{itemTitle}&rdquo;</span>? This cannot be undone.</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</button>
              <form action={action}>
                <input type="hidden" name="id" value={itemId} />
                <button type="submit" className="w-full rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-800 sm:w-auto">Yes, delete</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
