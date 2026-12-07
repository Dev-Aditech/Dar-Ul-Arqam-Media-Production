"use client";
import { useState } from "react";
import type { PlaylistVideo } from "@/lib/types";

export default function SeriesPlayer({ playlistId, videos }: { playlistId: string | null; videos: PlaylistVideo[] }) {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const current = videos[index];
  const src = `https://www.youtube.com/embed/${current.id}?${playlistId ? `list=${playlistId}&` : ""}rel=0${autoplay ? "&autoplay=1" : ""}`;

  const play = (i: number) => {
    setIndex(i);
    setAutoplay(true);
    document.getElementById("series-player")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8">
        <div id="series-player" className="aspect-video scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-emerald-950 shadow-md">
          <iframe key={src} className="h-full w-full" src={src} title={current.title} allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <h2 className="mt-5 text-xl font-extrabold text-slate-900">{current.title}</h2>
        <p className="mt-1 text-sm text-slate-500">Video {index + 1} of {videos.length}</p>
      </div>

      <div className="lg:col-span-4">
        <h3 className="mb-3 text-sm font-bold text-slate-500">Videos in this series ({videos.length})</h3>
        <ol className="space-y-2 lg:max-h-[34rem] lg:overflow-y-auto lg:pr-1">
          {videos.map((v, i) => (
            <li key={v.id}>
              <button onClick={() => play(i)} aria-current={i === index} className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-all ${i === index ? "border-emerald-700 bg-emerald-50" : "border-slate-200 bg-white hover:border-emerald-300"}`}>
                <span className="w-6 shrink-0 text-center text-xs font-bold text-slate-400">{i === index ? <i className="fa-solid fa-play text-emerald-800" aria-hidden="true" /> : i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.thumb} alt="" loading="lazy" className="aspect-video w-28 shrink-0 rounded-lg object-cover" />
                <span className="line-clamp-3 text-sm font-semibold text-slate-900" dir="auto">{v.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
