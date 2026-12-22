import Image from "next/image";
import Link from "next/link";
import { SITE, STATIONS, formatDate, heroBackground } from "@/lib/site";
import { getArticles, getMedia } from "@/lib/data";

export const revalidate = 60;

export default async function Home() {
  const [videos, radio, articles] = await Promise.all([getMedia("video"), getMedia("radio"), getArticles()]);
  const featured = videos[0];
  const latestRadio = radio[0];
  const latestArticle = articles[0];

  return (
    <>
      <section className="relative overflow-hidden bg-emerald-950 text-white py-20 lg:py-28" style={{ backgroundImage: heroBackground("home"), backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-linear-to-r from-emerald-950/90 via-emerald-950/70 to-emerald-950/30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Where Creativity Meets <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 to-amber-500">Beneficial Knowledge</span>
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Watch and listen to Islamic lectures, follow our weekly radio programs, and read the story of Islam and the Hadith in clear words.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link href="/video-lectures" className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold shadow-lg transition-all flex items-center gap-2"><i className="fa-solid fa-circle-play" aria-hidden="true" />Lecture Library</Link>
              <Link href="/stories" className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold transition-all flex items-center gap-2"><i className="fa-solid fa-book-open" aria-hidden="true" />Article Library</Link>
              <Link href="/library" className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold transition-all flex items-center gap-2"><i className="fa-solid fa-file-pdf" aria-hidden="true" />PDF Library</Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {[
              ["/video-lectures", "fa-video", "Video Lectures"],
              ["/audio-lectures", "fa-headphones", "Audio Lectures"],
              ["/radio", "fa-tower-broadcast", "Radio Programs"],
              ["/stories", "fa-book-open", "Stories & Hadith"],
            ].map(([href, icon, label]) => (
              <Link key={href} href={href} className="p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-sm transition-all group">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><i className={`fa-solid ${icon}`} /></div>
                <p className="font-bold text-sm">{label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">Latest from Dar Ul-Arqam</h2>
          {!featured && !latestRadio && !latestArticle ? (
            <p className="text-slate-500">New lectures, radio programs and articles will appear here soon, in shaa Allah.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {latestRadio && (
                <Link href="/radio" className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800">Radio · {latestRadio.station}</span>
                  <h3 className="text-lg font-bold text-slate-900 pt-1">{latestRadio.title}</h3>
                  {latestRadio.description && <p className="text-sm text-slate-600">{latestRadio.description}</p>}
                  {latestRadio.air_date && <p className="text-xs text-slate-500">{formatDate(latestRadio.air_date)}</p>}
                </Link>
              )}
              {latestArticle && (
                <Link href={`/stories/${latestArticle.slug}`} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">{latestArticle.category}</span>
                  <h3 className="text-lg font-bold text-slate-900 pt-1">{latestArticle.title}</h3>
                  {latestArticle.excerpt && <p className="text-sm text-slate-600">{latestArticle.excerpt}</p>}
                  <p className="text-xs text-slate-500">{formatDate(latestArticle.published_at)}</p>
                </Link>
              )}
              {featured && (
                <Link href="/video-lectures" className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-sky-100 text-sky-800">Video series</span>
                  <h3 className="text-lg font-bold text-slate-900 pt-1">{featured.title}</h3>
                  {featured.description && <p className="text-sm text-slate-600">{featured.description}</p>}
                  {featured.lessons ? <p className="text-xs text-slate-500">{featured.lessons} lessons</p> : null}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-5 gap-10 items-center">
          <Image src="/images/ebook-library.png" alt="Online Islamic eBook Library: Hadith, Aqeedah, Seerah, Fiqh, Fataawaa and Women's Corner" width={640} height={640} className="md:col-span-2 mx-auto h-auto w-full max-w-xs drop-shadow-xl" />
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">Online Islamic eBook Library</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Beneficial knowledge at your fingertips</h2>
            <p className="text-slate-600">Read Hadith, Aqeedah, Seerah, Fiqh, Fataawaa and Women&rsquo;s Corner books online, or download them as PDF to keep.</p>
            <Link href="/library" className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-900"><i className="fa-solid fa-book-open" aria-hidden="true" />Browse the library</Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold">On the airwaves every week</h2>
            <p className="text-emerald-100/90 max-w-2xl mx-auto">Our programs are broadcast on four partner stations. Catch up on any you missed in the radio archive.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STATIONS.map((s) => (
              <div key={s.name} className="bg-emerald-900/70 border border-emerald-700/80 rounded-2xl p-6">
                <h3 className="text-lg font-extrabold">{s.name}</h3>
                <p className="text-2xl font-black text-amber-400 mt-1">{s.freq}</p>
              </div>
            ))}
          </div>
          <Link href="/radio" className="inline-flex px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold transition-all">Browse radio archive</Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 space-y-3">
            <h3 className="text-xl font-extrabold text-slate-900">Graphics design & printing</h3>
            <p className="text-slate-600">Flyers, banners, certificates, booklets, and Arabic and Yorùbá typesetting, done neatly and professionally.</p>
            <Link href="/services" className="inline-block font-bold text-emerald-800 hover:text-emerald-600">See our services</Link>
          </div>
          <div className="p-8 rounded-3xl bg-linear-to-br from-emerald-800 to-emerald-950 text-white space-y-3">
            <h3 className="text-xl font-extrabold">RealityPay</h3>
            <p className="text-emerald-100/90">Data, airtime, electricity, TV and other digital services on our sister website.</p>
            <a href={SITE.realityPayUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold transition-all">
              Visit RealityPay <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}