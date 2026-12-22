import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMedia, getMediaItem } from "@/lib/data";
import { thumbnailFor } from "@/lib/youtube";
import { embedSrc } from "@/lib/site";
import { shareMetadata } from "@/lib/share-meta";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ShareButton from "@/components/ShareButton";

type Props = { params: Promise<{ id: string }> };
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getMedia("audio")).map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getMediaItem(id);
  if (!item) return { title: "Audio lecture" };
  return shareMetadata({
    title: item.title,
    description: item.description ?? `${item.speaker ? `${item.speaker}: ` : ""}Listen to this lecture on Dar Ul-Arqam Media Production.`,
    path: `/audio-lectures/${id}`,
    image: await thumbnailFor(item.url),
  });
}

export default async function AudioPage({ params }: Props) {
  const { id } = await params;
  const item = await getMediaItem(id);
  if (!item || item.type !== "audio") notFound();

  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/audio-lectures" className="text-sm font-semibold text-emerald-800 hover:text-emerald-600"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />All audio lectures</Link>
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl" dir="auto">{item.title}</h1>
            <p className="mt-1 text-slate-500">{[item.speaker, item.category].filter(Boolean).join(" · ")}</p>
            {item.description && <p className="mt-3 max-w-2xl text-slate-600" dir="auto">{item.description}</p>}
          </div>
          <ShareButton path={`/audio-lectures/${id}`} title={item.title} text={`Listen to "${item.title}" on Dar Ul-Arqam Media Production`} className="shrink-0" />
        </div>

        <div className="mt-8">
          {embedSrc(item.url) ? (
            <YouTubeEmbed url={item.url} title={item.title} />
          ) : (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-900"><i className="fa-solid fa-play" aria-hidden="true" />Listen on YouTube Music</a>
          )}
        </div>
      </div>
    </section>
  );
}