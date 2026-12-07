import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMediaItem } from "@/lib/data";
import { getPlaylistVideos } from "@/lib/youtube";
import { playlistIdOf } from "@/lib/site";
import SeriesPlayer from "@/components/SeriesPlayer";
import YouTubeEmbed from "@/components/YouTubeEmbed";

type Props = { params: Promise<{ id: string }> };
export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getMediaItem(id);
  return { title: item?.title ?? "Video series" };
}

export default async function SeriesPage({ params }: Props) {
  const { id } = await params;
  const item = await getMediaItem(id);
  if (!item || item.type !== "video") notFound();

  const list = playlistIdOf(item.url);
  const result = list ? await getPlaylistVideos(list) : null;

  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/video-lectures" className="text-sm font-semibold text-emerald-800 hover:text-emerald-600"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />All video series</Link>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl" dir="auto">{item.title}</h1>
        {item.description && <p className="mt-2 max-w-3xl text-slate-600">{item.description}</p>}
        <div className="mt-8">
          {result ? (
            <SeriesPlayer playlistId={list} videos={result.videos} />
          ) : (
            <div className="max-w-4xl"><YouTubeEmbed url={item.url} title={item.title} /></div>
          )}
        </div>
      </div>
    </section>
  );
}
