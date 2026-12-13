import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { SITE, mapsLink, socialLinks } from "@/lib/site";
import { waNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Contact" };

const card = "flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-emerald-400";
const iconBox = "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800";
const small = "block text-xs font-semibold text-slate-500";

export default function Page() {
  const socials = socialLinks();
  return (
    <>
      <PageHero image="contact" icon="fa-envelope" title="Contact Us" text="Questions, radio adverts or feedback? Call us, message us on WhatsApp, visit an office, or send the form below." />
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <a href={`tel:+${waNumber(SITE.phoneRaw)}`} className={card}>
              <span className={iconBox}><i className="fa-solid fa-phone" aria-hidden="true" /></span>
              <span><span className={small}>Call us (mobile)</span><span className="block font-bold text-slate-900">{SITE.phone}</span></span>
            </a>
            <a href={`tel:+${waNumber(SITE.officeLineRaw)}`} className={card}>
              <span className={iconBox}><i className="fa-solid fa-phone-volume" aria-hidden="true" /></span>
              <span><span className={small}>Office line</span><span className="block font-bold text-slate-900">{SITE.officeLine}</span></span>
            </a>
            <a href={`https://wa.me/${waNumber(SITE.phoneRaw)}`} target="_blank" rel="noopener noreferrer" className={`${card} sm:col-span-2`}>
              <span className={iconBox}><i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" /></span>
              <span><span className={small}>WhatsApp</span><span className="block font-bold text-slate-900">Chat with us</span></span>
            </a>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">Email</h2>
            {SITE.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className={card}>
                <span className={iconBox}><i className="fa-solid fa-envelope" aria-hidden="true" /></span>
                <span className="min-w-0 break-all font-bold text-slate-900">{e}</span>
              </a>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">Our offices</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {SITE.offices.map((o) => (
                <a key={o.name} href={mapsLink(o.address)} target="_blank" rel="noopener noreferrer" className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-emerald-400">
                  <div className="flex items-start gap-3">
                    <span className={iconBox}><i className="fa-solid fa-location-dot" aria-hidden="true" /></span>
                    <span><span className="block font-extrabold text-slate-900">{o.name}</span><span className="mt-1 block text-sm text-slate-600">{o.address}</span></span>
                  </div>
                  <span className="text-sm font-bold text-emerald-800"><i className="fa-solid fa-diamond-turn-right mr-1.5" aria-hidden="true" />Get directions</span>
                </a>
              ))}
            </div>
          </div>

          {socials.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-slate-600">Follow us</span>
              {socials.map((s) => (
                <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-white transition hover:bg-emerald-700">
                  <i className={`fa-brands ${s.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <div className="max-w-xl mx-auto">
            <h2 className="mb-3 text-lg font-extrabold text-slate-900">Send us a message</h2>
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm"><RequestForm showService={false} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
