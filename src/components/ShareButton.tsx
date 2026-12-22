"use client";
import { useEffect, useRef, useState } from "react";
import { SITE_URL } from "@/lib/site";

// Share button: opens the phone's own share sheet on mobile, and a small menu
// (WhatsApp, Telegram, Facebook, X, Email, Copy link) on computers.
export default function ShareButton({ path, title, text, variant = "button", className = "" }: {
  path: string; title: string; text: string; variant?: "button" | "icon"; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [open]);

  const fullUrl = () => new URL(path, SITE_URL).toString();

  const onClick = async () => {
    if (typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title, text, url: fullUrl() }); } catch { /* closed without sharing */ }
      return;
    }
    setOpen((o) => !o);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", fullUrl());
    }
  };

  const enc = encodeURIComponent;
  const links = open ? (() => {
    const u = fullUrl();
    return [
      { label: "WhatsApp", icon: "fa-brands fa-whatsapp", color: "text-emerald-600", href: `https://wa.me/?text=${enc(`${text}\n${u}`)}` },
      { label: "Telegram", icon: "fa-brands fa-telegram", color: "text-sky-500", href: `https://t.me/share/url?url=${enc(u)}&text=${enc(text)}` },
      { label: "Facebook", icon: "fa-brands fa-facebook-f", color: "text-blue-600", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}` },
      { label: "X (Twitter)", icon: "fa-brands fa-x-twitter", color: "text-slate-900", href: `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(u)}` },
      { label: "Email", icon: "fa-solid fa-envelope", color: "text-amber-600", href: `mailto:?subject=${enc(title)}&body=${enc(`${text}\n${u}`)}` },
    ];
  })() : [];

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button type="button" onClick={onClick} aria-haspopup="menu" aria-expanded={open} aria-label={variant === "icon" ? `Share ${title}` : undefined}
        className={variant === "icon"
          ? "flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          : "inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-700"}>
        <i className="fa-solid fa-share-nodes text-emerald-800" aria-hidden="true" />
        {variant === "button" && <span>Share</span>}
      </button>

      {open && (
        <div role="menu" className="absolute right-0 z-30 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 text-left shadow-xl">
          {links.map((l) => (
            <a key={l.label} role="menuitem" href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
              <i className={`${l.icon} w-5 text-center text-base ${l.color}`} aria-hidden="true" />{l.label}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={copy} className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50">
            <i className={`fa-solid ${copied ? "fa-check text-emerald-600" : "fa-link text-slate-500"} w-5 text-center text-base`} aria-hidden="true" />
            {copied ? "Link copied!" : "Copy link"}
          </button>
        </div>
      )}
    </div>
  );
}