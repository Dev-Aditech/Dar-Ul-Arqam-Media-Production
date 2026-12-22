"use client";
import Link from "next/link";
import { useState } from "react";
import type { MediaItem } from "@/lib/types";
import { embedSrc } from "@/lib/site";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ShareButton from "@/components/ShareButton";

export default function AudioList({ items }: { items: MediaItem[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  if (items.length === 0) return <p className="text-center text-slate-500 py-16">Audio lectures are coming soon, in shaa Allah.</p>;

  return (
    <div className="space-y-4">
      {items.map((a) => {
        const canEmbed = !!embedSrc(a.url);
        const playing = playingId === a.id;
        const btn = "shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-all";
        return (
          <div key={a.id} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0"><i className="fa-solid fa-headphones" aria-hidden="true" /></div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900" dir="auto"><Link href={`/audio-lectures/${a.id}`} className="hover:text-emerald-800 hover:underline">{a.title}</Link></h3>
                  <p className="text-sm text-slate-500">{[a.speaker, a.category].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:shrink-0">
                <ShareButton variant="icon" path={`/audio-lectures/${a.id}`} title={a.title} text={`Listen to "${a.title}" on Dar Ul-Arqam Media Production`} />
                {canEmbed ? (
                  <button onClick={() => setPlayingId(playing ? null : a.id)} className={btn}><i className={`fa-solid ${playing ? "fa-xmark" : "fa-play"}`} />{playing ? "Close" : "Listen"}</button>
                ) : (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className={btn}><i className="fa-solid fa-play" />Listen</a>
                )}
              </div>
            </div>
            {playing && <YouTubeEmbed url={a.url} title={a.title} />}
          </div>
        );
      })}
    </div>
  );
}