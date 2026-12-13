import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "Dar Ul-Arqam Media Production brings knowledge, creativity and media together.",
};

const WHAT = [
  ["fa-pen-nib", "Graphics design & printing", "Flyers, banners, certificates, booklets and more, designed and printed neatly and professionally."],
  ["fa-book-open", "Publishing & Arabic books", "Typesetting with full Arabic tashkeel and Yorùbá tone marks for books and academic work."],
  ["fa-tower-broadcast", "Radio & media", "Weekly Islamic programs on four partner stations, and professional radio adverts and jingles."],
  ["fa-graduation-cap", "Lectures & knowledge", "Video and audio lectures, with stories of Islam and the Hadith written in clear words."],
];

export default function Page() {
  return (
    <>
      <PageHero image="about" icon="fa-circle-info" title="About Dar Ul-Arqam" text="Knowledge. Creativity. Media." />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Who we are</h2>
            <p className="text-slate-600 leading-relaxed">Dar Ul-Arqam Media Production is a growing media, creative and educational platform. We bring together quality graphics, professional printing, Islamic media, educational resources and radio broadcasting in one place.</p>
            <p className="text-slate-600 leading-relaxed">We serve individuals and students, businesses, Islamic organisations and the wider community, with one aim: to make beneficial knowledge easy to find and easy to share, and to present every message neatly and professionally.</p>
          </div>
          <div className="md:col-span-2">
            <Image src="/images/logo.png" alt="Dar Ul-Arqam Media Production logo" width={256} height={256} className="mx-auto h-auto w-full max-w-[16rem] drop-shadow-xl" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-slate-900 mb-10">What we do</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHAT.map(([icon, title, text]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><i className={`fa-solid ${icon}`} aria-hidden="true" /></div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-emerald-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Knowledge · Creativity · Media</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Let&rsquo;s work together</h2>
          <p className="text-emerald-100/90">Need a design, a print job, a radio advert or an answer to a question? We would love to hear from you.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-xl bg-amber-500 px-6 py-3 font-bold text-emerald-950 hover:bg-amber-400 transition-all">Contact us</Link>
            <Link href="/services" className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition-all">See our services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
