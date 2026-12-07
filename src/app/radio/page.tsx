import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import RadioArchive from "@/components/RadioArchive";
import { getMedia } from "@/lib/data";
import { SITE, STATIONS } from "@/lib/site";
import { waNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Radio Programs" };
export const revalidate = 60;

export default async function Page() {
  const items = await getMedia("radio");
  return (
    <>
      <PageHero image="radio" icon="fa-tower-broadcast" title="Radio Programs" text="Our weekly programs from Crown FM, Orisun FM, Oodua FM and Great FM, archived here." />

      <section className="bg-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <Image src="/images/radio-network.png" alt="Dar Ul-Arqam radio network: Orisun FM 89.5, Crown FM 101.5, Oodua FM 90.9, Great FM 94.5" width={640} height={640} className="mx-auto h-auto w-full max-w-sm drop-shadow-xl" />
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Listen on four partner stations</h2>
            <p className="text-slate-600">Tune in during the week, or catch up on any program you missed in the archive below.</p>
            <ul className="grid grid-cols-2 gap-3">
              {STATIONS.map((s) => (
                <li key={s.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-sm font-bold text-slate-900">{s.name}</p>
                  <p className="text-lg font-black text-emerald-800">{s.freq} FM</p>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-emerald-950 p-5 text-white space-y-3">
              <p className="font-bold">Want to advertise on our radio network?</p>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-emerald-950 hover:bg-amber-400"><i className="fa-solid fa-phone" aria-hidden="true" />Call {SITE.phone}</a>
                <a href={`https://wa.me/${waNumber(SITE.phoneRaw)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold hover:bg-white/10"><i className="fa-brands fa-whatsapp" aria-hidden="true" />WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"><RadioArchive items={items} /></div></section>
    </>
  );
}
