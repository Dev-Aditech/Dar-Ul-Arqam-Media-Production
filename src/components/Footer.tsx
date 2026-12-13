import Image from "next/image";
import Link from "next/link";
import { NAV, STATIONS, SITE, mapsLink, socialLinks } from "@/lib/site";
import { waNumber } from "@/lib/format";

const row = "flex items-start gap-2.5";
const icon = "mt-1 w-4 shrink-0 text-center text-emerald-400";

export default function Footer() {
  const socials = socialLinks();
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={56} height={56} className="h-14 w-14 rounded-full" />
              <p className="font-extrabold text-lg text-white">DAR UL-ARQAM <span className="block text-amber-400 text-xs tracking-widest uppercase">{SITE.tagline}</span></p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">Where creativity meets beneficial knowledge. Lectures, radio, written stories, graphics and printing in one place.</p>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-300 transition hover:bg-emerald-800 hover:text-white">
                    <i className={`fa-brands ${s.icon}`} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-bold text-white mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-amber-400 transition-colors">{n.label}</Link></li>)}
              <li><a href={SITE.realityPayUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">RealityPay</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-bold text-white mb-3">Contact us</h4>
            <ul className="space-y-2.5 text-sm">
              <li className={row}><i className={`fa-solid fa-phone ${icon}`} aria-hidden="true" /><span><a href={`tel:+${waNumber(SITE.phoneRaw)}`} className="font-semibold text-amber-400 hover:text-amber-300">{SITE.phone}</a><span className="text-slate-500"> · mobile</span></span></li>
              <li className={row}><i className={`fa-solid fa-phone-volume ${icon}`} aria-hidden="true" /><span><a href={`tel:+${waNumber(SITE.officeLineRaw)}`} className="font-semibold text-amber-400 hover:text-amber-300">{SITE.officeLine}</a><span className="text-slate-500"> · office line</span></span></li>
              <li className={row}><i className={`fa-brands fa-whatsapp ${icon}`} aria-hidden="true" /><a href={`https://wa.me/${waNumber(SITE.phoneRaw)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp us</a></li>
              {SITE.emails.map((e) => (
                <li key={e} className={row}><i className={`fa-solid fa-envelope ${icon}`} aria-hidden="true" /><a href={`mailto:${e}`} className="break-all hover:text-white">{e}</a></li>
              ))}
              {SITE.offices.map((o) => (
                <li key={o.name} className={row}>
                  <i className={`fa-solid fa-location-dot ${icon}`} aria-hidden="true" />
                  <span><strong className="text-white">{o.name}:</strong> <a href={mapsLink(o.address)} target="_blank" rel="noopener noreferrer" className="hover:text-white">{o.address}</a></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} Dar Ul-Arqam Media Production. All rights reserved.</p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {STATIONS.map((s) => <span key={s.name} className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5">{s.name} {s.freq}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
