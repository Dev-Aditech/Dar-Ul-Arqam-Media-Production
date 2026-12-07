import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getMedia } from "@/lib/data";
import { getPlaylistVideos } from "@/lib/youtube";
import { parseYouTube, playlistIdOf } from "@/lib/site";

export const metadata: Metadata = { title: "Video Lectures" };
export const revalidate = 60;

export default async function Page() {
  const items = await getMedia("video");
  const cards = await Promise.all(items.map(async (m) => {
    const list = playlistIdOf(m.url);
    const summary = list ? await getPlaylistVideos(list, 50) : null;
    const single = parseYouTube(m.url);
    const thumb = summary?.videos[0]?.thumb ?? (single?.kind === "video" ? `https://i.ytimg.com/vi/${single.id}/hqdefault.jpg` : null);
    const count = summary?.total ?? m.lessons ?? (list ? null : 1);
    return { m, thumb, count };
  }));

  return (
    <>
      <PageHero image="video" icon="fa-video" title="Video Lectures" text="Choose a series to watch all its lessons in order, from any device." />
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cards.length === 0 ? (
            <p className="py-16 text-center text-slate-500">Video lectures are coming soon, in shaa Allah.</p>
          ) : (
            <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map(({ m, thumb, count }) => (
                <Link key={m.id} href={`/video-lectures/${m.id}`} className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900 to-emerald-950 shadow-sm ring-1 ring-slate-200 transition-all group-hover:shadow-lg">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-amber-400"><i className="fa-solid fa-circle-play text-5xl" aria-hidden="true" /></div>
                    )}
                    {count ? (
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2 py-1 text-xs font-bold text-white"><i className="fa-solid fa-list" aria-hidden="true" />{count} {count === 1 ? "video" : "videos"}</span>
                    ) : null}
                  </div>
                  <h2 className="mt-3 line-clamp-2 font-bold text-slate-900 group-hover:text-emerald-800" dir="auto">{m.title}</h2>
                  {m.description && <p className="mt-1 line-clamp-2 text-sm text-slate-500">{m.description}</p>}
                  <p className="mt-1 text-sm font-semibold text-emerald-800">View full series</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
