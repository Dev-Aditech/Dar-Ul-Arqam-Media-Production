import Image from "next/image";
import Link from "next/link";
import { NAV, STATIONS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={56} height={56} className="h-14 w-14 rounded-full" />
              <p className="font-extrabold text-lg text-white">DAR UL-ARQAM <span className="block text-amber-400 text-xs tracking-widest uppercase">{SITE.tagline}</span></p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">Where creativity meets beneficial knowledge. Lectures, radio, written stories, graphics and printing in one place.</p>
            <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300"><i className="fa-solid fa-phone" aria-hidden="true" />{SITE.phone}</a>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-sm font-bold text-white mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-amber-400 transition-colors">{n.label}</Link></li>)}
              <li><a href={SITE.realityPayUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">RealityPay</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="text-sm font-bold text-white mb-3">Our radio network</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {STATIONS.map((s) => <div key={s.name} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">{s.name} {s.freq}</div>)}
            </div>
          </div>
        </div>
        <p className="pt-6 text-xs text-slate-500">&copy; {new Date().getFullYear()} Dar Ul-Arqam Media Production. All rights reserved.</p>
      </div>
    </footer>
  );
}
