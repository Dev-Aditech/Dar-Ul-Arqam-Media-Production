"use client";
import { useEffect, useState } from "react";
import { WORK } from "@/lib/site";

export default function WorkGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  const step = (d: number) => setOpen((i) => (i === null ? null : (i + d + WORK.length) % WORK.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : (i + 1) % WORK.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : (i - 1 + WORK.length) % WORK.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const current = open === null ? null : WORK[open];

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {WORK.map((w, i) => (
          <button key={w.src} type="button" onClick={() => setOpen(i)} className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-700">
            <div className="overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.src} alt={w.title} loading="lazy" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]" />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">{w.category}</p>
              <p className="mt-0.5 font-bold text-slate-900">{w.title}</p>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4" onClick={close}>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"><i className="fa-solid fa-xmark text-lg" aria-hidden="true" /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"><i className="fa-solid fa-chevron-left" aria-hidden="true" /></button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"><i className="fa-solid fa-chevron-right" aria-hidden="true" /></button>
          <figure className="max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.title} className="max-h-[78vh] w-auto rounded-xl bg-white" />
            <figcaption className="mt-3 text-center text-sm font-semibold text-white">{current.title} <span className="text-amber-400">· {current.category}</span></figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
