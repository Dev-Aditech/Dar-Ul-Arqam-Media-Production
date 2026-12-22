"use client";
import { useState } from "react";
import type { MediaItem } from "@/lib/types";
import { STATIONS, embedSrc, formatDate } from "@/lib/site";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export default function RadioArchive({ items }: { items: MediaItem[] }) {
  const [station, setStation] = useState("All");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const list = station === "All" ? items : items.filter((p) => p.station === station);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2.5 mb-8">
        {["All", ...STATIONS.map((s) => s.name)].map((s) => (
          <button key={s} onClick={() => setStation(s)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${station === s ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{s}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {list.map((p) => {
          const canEmbed = !!embedSrc(p.url);
          const playing = playingId === p.id;
          const link = "self-start inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-600";
          return (
            <article key={p.id} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800">{p.station}</span>
                  {p.air_date && <span className="text-slate-500">{formatDate(p.air_date)}</span>}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                {p.description && <p className="text-sm text-slate-600">{p.description}</p>}
              </div>
              {playing && <YouTubeEmbed url={p.url} title={p.title} />}
              {canEmbed ? (
                <button onClick={() => setPlayingId(playing ? null : p.id)} className={link}><i className={`fa-solid ${playing ? "fa-circle-xmark" : "fa-circle-play"} text-lg`} />{playing ? "Close player" : "Play"}</button>
              ) : (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={link}><i className="fa-solid fa-circle-play text-lg" />Listen</a>
              )}
            </article>
          );
        })}
        {list.length === 0 && <p className="text-slate-500 md:col-span-2 text-center py-10">No programs here yet. Check back soon.</p>}
      </div>
    </>
  );
}