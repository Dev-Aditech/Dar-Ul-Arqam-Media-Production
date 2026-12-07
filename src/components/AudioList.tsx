"use client";
import { useState } from "react";
import type { MediaItem } from "@/lib/types";
import { embedSrc } from "@/lib/site";
import YouTubeEmbed from "@/components/YouTubeEmbed";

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
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0"><i className="fa-solid fa-headphones" /></div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900">{a.title}</h3>
                  <p className="text-sm text-slate-500">{[a.speaker, a.category].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
              {canEmbed ? (
                <button onClick={() => setPlayingId(playing ? null : a.id)} className={btn}><i className={`fa-solid ${playing ? "fa-xmark" : "fa-play"}`} />{playing ? "Close" : "Listen"}</button>
              ) : (
                <a href={a.url} target="_blank" rel="noopener noreferrer" className={btn}><i className="fa-solid fa-play" />Listen</a>
              )}
            </div>
            {playing && <YouTubeEmbed url={a.url} title={a.title} />}
          </div>
        );
      })}
    </div>
  );
}
