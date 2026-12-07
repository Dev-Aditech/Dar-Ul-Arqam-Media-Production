import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { SITE } from "@/lib/site";
import { waNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PageHero image="contact" icon="fa-envelope" title="Contact Us" text="Questions, radio adverts or feedback? Call us, message us on WhatsApp, or send the form below." />
      <section className="py-14 sm:py-20">
        <div className="max-w-xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <a href={`tel:${SITE.phoneRaw}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-emerald-400 transition-all">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><i className="fa-solid fa-phone" aria-hidden="true" /></span>
              <span><span className="block text-xs font-semibold text-slate-500">Call us</span><span className="block font-bold text-slate-900">{SITE.phone}</span></span>
            </a>
            <a href={`https://wa.me/${waNumber(SITE.phoneRaw)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-emerald-400 transition-all">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" /></span>
              <span><span className="block text-xs font-semibold text-slate-500">WhatsApp</span><span className="block font-bold text-slate-900">Chat with us</span></span>
            </a>
          </div>
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm"><RequestForm showService={false} /></div>
        </div>
      </section>
    </>
  );
}
