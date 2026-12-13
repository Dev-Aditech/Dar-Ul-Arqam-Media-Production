"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "fa-house" },
  { label: "Lectures & Radio", href: "/admin/media", icon: "fa-tower-broadcast" },
  { label: "Articles", href: "/admin/articles", icon: "fa-book-open" },
  { label: "eBook Library", href: "/admin/books", icon: "fa-book" },
  { label: "Categories", href: "/admin/categories", icon: "fa-tags" },
  { label: "Requests", href: "/admin/requests", icon: "fa-inbox" },
];

export function AdminShell({ children, adminEmail, newRequestsCount, signOutAction }: {
  children: ReactNode; adminEmail: string; newRequestsCount: number; signOutAction: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  useEffect(() => {
    if (!confirmOut) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setConfirmOut(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmOut]);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const title = pathname === "/admin" ? "Dashboard"
    : pathname.startsWith("/admin/media/") ? "Lecture & Radio Editor"
    : pathname.startsWith("/admin/media") ? "Lectures & Radio"
    : pathname.startsWith("/admin/articles/") ? "Article Editor"
    : pathname.startsWith("/admin/articles") ? "Articles"
    : pathname.startsWith("/admin/books/") ? "Book Editor"
    : pathname.startsWith("/admin/books") ? "eBook Library"
    : pathname.startsWith("/admin/categories") ? "Categories"
    : pathname.startsWith("/admin/requests") ? "Requests Inbox" : "Admin";

  const sidebar = () => (
    <div className="flex h-full flex-col bg-emerald-950 text-white">
      <div className="flex h-20 items-center justify-between border-b border-emerald-900 px-5">
        <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={40} height={40} className="h-10 w-10 rounded-full" />
          <div>
            <span className="block text-base font-extrabold leading-none tracking-tight">DAR UL-ARQAM</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-widest text-amber-400">Admin</span>
          </div>
        </Link>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu" className="rounded-xl p-2 text-emerald-200 hover:bg-emerald-900 hover:text-white lg:hidden"><i className="fa-solid fa-xmark text-xl" aria-hidden="true" /></button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 space-y-1.5 px-4 py-6">
        {NAV.map((item) => {
          const active = isActive(item.href);
          const count = item.href === "/admin/requests" ? newRequestsCount : 0;
          return (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-amber-400 ${active ? "bg-emerald-900 text-amber-400" : "text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white"}`}>
              <span className="flex items-center gap-3.5">
                <i className={`fa-solid ${item.icon} w-5 text-center text-base ${active ? "text-amber-400" : "text-emerald-400"}`} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {count > 0 && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-extrabold text-emerald-950">{count}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-emerald-900 p-4">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-emerald-200 transition hover:bg-emerald-900/60 hover:text-white">
          <i className="fa-solid fa-arrow-up-right-from-square w-5 text-center text-amber-400" aria-hidden="true" /><span>View website</span>
        </a>
        <button type="button" onClick={() => { setOpen(false); setConfirmOut(true); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-emerald-200 transition hover:bg-rose-950/70 hover:text-rose-200">
          <i className="fa-solid fa-right-from-bracket w-5 text-center text-rose-300" aria-hidden="true" /><span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar()}</aside>

      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute left-0 top-0 h-full w-72 max-w-[85vw] shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}>{sidebar()}</div>
      </div>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-8">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} aria-label="Open navigation menu" aria-expanded={open} className="rounded-xl border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-50 lg:hidden"><i className="fa-solid fa-bars text-lg" aria-hidden="true" /></button>
            <h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-bold text-slate-900">Admin account</p>
              <p className="text-xs text-slate-500">{adminEmail}</p>
            </div>
            <div aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-sm font-bold uppercase text-amber-400">{adminEmail.slice(0, 2) || "DA"}</div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>

      {confirmOut && (
        <div role="dialog" aria-modal="true" aria-labelledby="signout-title" className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs" onClick={() => setConfirmOut(false)}>
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><i className="fa-solid fa-right-from-bracket text-lg" aria-hidden="true" /></div>
              <div>
                <h3 id="signout-title" className="text-base font-bold text-slate-900">Sign out?</h3>
                <p className="mt-1.5 text-sm text-slate-600">You will need your email and password to sign in again.</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setConfirmOut(false)} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Stay signed in</button>
              <form action={signOutAction}>
                <button type="submit" className="w-full rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:w-auto">Yes, sign out</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
