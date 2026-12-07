"use client";
import { FormEvent, useState } from "react";
import { SERVICES } from "@/lib/site";
import { submitRequest } from "@/lib/actions";

const field = "w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700";

export default function RequestForm({ showService = true }: { showService?: boolean }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const result = await submitRequest(new FormData(e.currentTarget));
    setBusy(false);
    if (result.ok) setSent(true);
    else setError(result.error ?? "Something went wrong.");
  };

  if (sent) {
    return (
      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
        <p className="font-bold">Request received</p>
        <p className="text-sm">Jazaakumullahu khayran. Our team will contact you shortly.</p>
        <button onClick={() => setSent(false)} className="text-sm font-semibold text-emerald-800 underline">Send another request</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Name / organization</label><input name="name" required className={field} placeholder="Your name" /></div>
        <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone / WhatsApp</label><input name="phone" type="tel" required className={field} placeholder="08012345678" /></div>
      </div>
      {showService && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Service</label>
          <select name="service" className={`${field} bg-slate-50`}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
      )}
      <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label><textarea name="message" required rows={4} className={field} placeholder="Tell us what you need" /></div>
      {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
      <button type="submit" disabled={busy} className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-bold transition-all">{busy ? "Sending..." : "Send request"}</button>
    </form>
  );
}
