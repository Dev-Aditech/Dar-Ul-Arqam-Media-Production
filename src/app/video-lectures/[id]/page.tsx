import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMediaItem } from "@/lib/data";
import { getPlaylistVideos, thumbnailFor } from "@/lib/youtube";
import { playlistIdOf } from "@/lib/site";
import { shareMetadata } from "@/lib/share-meta";
import SeriesPlayer from "@/components/SeriesPlayer";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ShareButton from "@/components/ShareButton";

type Props = { params: Promise<{ id: string }> };
export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getMediaItem(id);
  if (!item) return { title: "Video series" };
  return shareMetadata({
    title: item.title,
    description: item.description ?? "Watch this lecture series on Dar Ul-Arqam Media Production.",
    path: `/video-lectures/${id}`,
    image: await thumbnailFor(item.url),
  });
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
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl" dir="auto">{item.title}</h1>
            {item.description && <p className="mt-2 max-w-3xl text-slate-600">{item.description}</p>}
          </div>
          <ShareButton path={`/video-lectures/${id}`} title={item.title} text={`Watch "${item.title}" on Dar Ul-Arqam Media Production`} className="shrink-0" />
        </div>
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