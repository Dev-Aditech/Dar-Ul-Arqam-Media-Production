"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

const DRAWER_ITEMS = [{ href: "/", label: "Home", icon: "fa-house" }, ...NAV];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  // Lock page scroll while the drawer is open, and close it with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={44} height={44} className="h-11 w-11 rounded-full shadow-md transition-transform group-hover:scale-105" />
            <div>
              <span className="block font-extrabold text-lg sm:text-xl tracking-tight text-emerald-950 leading-none">DAR UL-ARQAM</span>
              <span className="block text-[11px] font-semibold tracking-widest text-amber-600 uppercase mt-0.5">{SITE.tagline}</span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={active(n.href) ? "text-emerald-800 font-semibold" : "text-slate-600 hover:text-emerald-800 transition-colors"}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={SITE.realityPayUrl} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-700 hover:to-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all">
              <i className="fa-solid fa-wallet text-amber-400" />
              <span>RealityPay</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70" />
            </a>
            <button aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="xl:hidden p-2.5 rounded-xl text-emerald-900 hover:bg-slate-100">
              <i className="fa-solid fa-bars text-xl" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer (kept outside the header so the blur effect does not affect its position) */}
      <div className={`xl:hidden fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-slate-900/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />

        <aside role="dialog" aria-modal="true" aria-label="Main menu" className={`absolute left-0 top-0 h-full w-[18.5rem] max-w-[85%] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between px-5 pt-6 pb-4">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={40} height={40} className="h-10 w-10 rounded-full" />
              <div>
                <span className="block font-extrabold text-base tracking-tight text-emerald-950 leading-none">DAR UL-ARQAM</span>
                <span className="block text-[10px] font-semibold tracking-widest text-amber-600 uppercase mt-0.5">{SITE.tagline}</span>
              </div>
            </Link>
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100">
              <i className="fa-solid fa-xmark text-lg" />
            </button>
          </div>

          <p className="px-5 pt-4 pb-2 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Menu</p>

          <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-1.5">
            {DRAWER_ITEMS.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-[15px] font-medium transition-colors ${active(n.href) ? "bg-emerald-50 text-emerald-900" : "text-slate-700 hover:bg-slate-50"}`}>
                <i className={`fa-solid ${n.icon} w-5 text-center ${active(n.href) ? "text-emerald-800" : "text-slate-500"}`} />
                <span>{n.label}</span>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <a href={SITE.realityPayUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 text-white font-semibold shadow-sm">
              <i className="fa-solid fa-wallet text-amber-400" />
              <span>Open RealityPay</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
