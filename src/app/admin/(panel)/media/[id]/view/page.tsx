import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPlaylistVideos } from "@/lib/youtube";
import { formatDate, playlistIdOf } from "@/lib/site";
import type { MediaItem } from "@/lib/types";
import { Badge, MEDIA_ICON, statusBadge } from "@/components/admin/Badge";
import YouTubeEmbed from "@/components/YouTubeEmbed";

type Props = { params: Promise<{ id: string }> };

export default async function MediaViewPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("media_items").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const m = data as MediaItem;

  const list = playlistIdOf(m.url);
  const result = list ? await getPlaylistVideos(list) : null;
  const hasKey = Boolean(process.env.YOUTUBE_API_KEY);
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/media" className="text-sm font-semibold text-emerald-800 hover:underline"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />Back to Lectures & Radio</Link>
        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2"><Badge variant={m.type} icon={MEDIA_ICON[m.type]}>{m.type}</Badge>{statusBadge(m.published)}</div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900" dir="auto">{m.title}</h2>
            {m.description && <p className="mt-1 max-w-2xl text-sm text-slate-600">{m.description}</p>}
            <p className="mt-2 text-xs text-slate-400">
              {m.station && `${m.station} · `}{m.air_date && `${formatDate(m.air_date)} · `}{m.speaker && `${m.speaker} · `}Added {formatDate(m.created_at)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/admin/media/${m.id}`} className={btn}><i className="fa-solid fa-pen" aria-hidden="true" />Edit</Link>
            <a href={m.url} target="_blank" rel="noopener noreferrer" className={btn}><i className="fa-brands fa-youtube text-rose-600" aria-hidden="true" />Open on YouTube</a>
            {m.type === "video" && m.published && <Link href={`/video-lectures/${m.id}`} target="_blank" className={btn}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />View on website</Link>}
          </div>
        </div>
      </div>

      {result ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h3 className="text-base font-extrabold text-slate-900">Videos in this series ({result.total})</h3>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.videos.map((v, i) => (
              <li key={v.id}>
                <a href={`https://www.youtube.com/watch?v=${v.id}&list=${list}`} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.thumb} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    <span className="absolute left-2 top-2 rounded-md bg-black/75 px-2 py-0.5 text-xs font-bold text-white">{i + 1}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-emerald-800" dir="auto">{v.title}</p>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section className="space-y-4">
          {list && !hasKey && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <i className="fa-solid fa-circle-info mt-0.5" aria-hidden="true" />
              <p>To list every video of a series here and on the website, add a <strong>YOUTUBE_API_KEY</strong> to your <code>.env.local</code> file. Until then the playlist plays in the YouTube player below.</p>
            </div>
          )}
          <div className="max-w-4xl"><YouTubeEmbed url={m.url} title={m.title} /></div>
        </section>
      )}
    </div>
  );
}
