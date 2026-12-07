"use client";
import Link from "next/link";
import { useState } from "react";
import { saveMedia } from "@/lib/actions";
import { STATIONS } from "@/lib/site";
import type { MediaItem, MediaType } from "@/lib/types";
import { Badge, MEDIA_ICON, statusBadge } from "@/components/admin/Badge";

const input = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900";
const lbl = "block text-sm font-bold text-slate-800";

export function MediaForm({ item, error }: { item: MediaItem | null; error?: string }) {
  const [type, setType] = useState<MediaType>(item?.type ?? "video");
  const [title, setTitle] = useState(item?.title ?? "");
  const [category, setCategory] = useState(item?.category ?? "");
  const [station, setStation] = useState(item?.station ?? STATIONS[0].name);
  const [airDate, setAirDate] = useState(item?.air_date ?? "");
  const [speaker, setSpeaker] = useState(item?.speaker ?? "");
  const [lessons, setLessons] = useState(item?.lessons ? String(item.lessons) : "");
  const [published, setPublished] = useState(item?.published ?? true);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form action={saveMedia} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-8">
        <input type="hidden" name="id" value={item?.id ?? ""} />

        {error && (
          <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <i className="fa-solid fa-circle-exclamation mt-0.5 text-rose-600" aria-hidden="true" />
            <div><p className="font-bold">Please check the form</p><p className="mt-0.5">{error}</p></div>
          </div>
        )}

        <div>
          <label htmlFor="type" className={lbl}>Content type <span className="text-rose-600">*</span></label>
          <select id="type" name="type" value={type} onChange={(e) => setType(e.target.value as MediaType)} className={input}>
            <option value="video">Video series</option>
            <option value="audio">Audio lecture</option>
            <option value="radio">Radio program</option>
          </select>
        </div>

        <div>
          <label htmlFor="title" className={lbl}>Title <span className="text-rose-600">*</span></label>
          <input id="title" name="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Explanation of Usool Ath-Thalaathah" className={input} />
        </div>

        <div>
          <label htmlFor="url" className={lbl}>YouTube or YouTube Music link <span className="text-rose-600">*</span></label>
          <input id="url" name="url" type="url" required defaultValue={item?.url} placeholder="https://www.youtube.com/watch?v=..." className={input} />
          <p className="mt-1.5 text-xs text-slate-500">Regular YouTube links play on the website. YouTube Music links open in YouTube Music.</p>
        </div>

        {type === "radio" && (
          <div className="grid gap-4 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="station" className={lbl}>Radio station <span className="text-rose-600">*</span></label>
              <select id="station" name="station" required value={station} onChange={(e) => setStation(e.target.value)} className={input}>
                {STATIONS.map((s) => <option key={s.name} value={s.name}>{s.name} {s.freq}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="air_date" className={lbl}>Air date <span className="text-rose-600">*</span></label>
              <input id="air_date" name="air_date" type="date" required value={airDate} onChange={(e) => setAirDate(e.target.value)} className={input} />
            </div>
          </div>
        )}

        {type === "audio" && (
          <div className="rounded-2xl border border-purple-200 bg-purple-50/40 p-4">
            <label htmlFor="speaker" className={lbl}>Speaker name</label>
            <input id="speaker" name="speaker" value={speaker} onChange={(e) => setSpeaker(e.target.value)} placeholder="e.g. Ustadh Abdul-Hameed" className={input} />
          </div>
        )}

        {type === "video" && (
          <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-4">
            <label htmlFor="lessons" className={lbl}>Number of lessons</label>
            <input id="lessons" name="lessons" type="number" min={1} value={lessons} onChange={(e) => setLessons(e.target.value)} placeholder="e.g. 12" className={input} />
          </div>
        )}

        <div>
          <label htmlFor="category" className={lbl}>Topic or category</label>
          <input id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Aqeedah, Seerah, Fiqh" className={input} />
        </div>

        <div>
          <label htmlFor="description" className={lbl}>Short description</label>
          <textarea id="description" name="description" rows={4} defaultValue={item?.description ?? ""} placeholder="A brief summary of what listeners or viewers will learn..." className={input} />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="published" checked={published} onChange={(e) => setPublished(e.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 accent-emerald-900" />
            <span className="text-sm font-semibold text-slate-800">Show on the website (untick to keep as a draft)</span>
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <Link href="/admin/media" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</Link>
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
            <i className="fa-solid fa-check text-amber-400" aria-hidden="true" /><span>{item ? "Save changes" : "Save item"}</span>
          </button>
        </div>
      </form>

      <div className="space-y-6 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Live website preview</p>
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <Badge variant={type} icon={MEDIA_ICON[type]}>{type}</Badge>
              {statusBadge(published)}
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-900">{title.trim() || "Your title will appear here"}</h3>
            {category && <p className="mt-1 text-xs font-medium text-emerald-800">{category}</p>}
            <div className="mt-3 border-t border-slate-200/80 pt-3 text-xs text-slate-500">
              {type === "radio" && <span><i className="fa-solid fa-tower-broadcast mr-1.5 text-amber-600" aria-hidden="true" />{station}{airDate ? ` · ${airDate}` : ""}</span>}
              {type === "audio" && <span><i className="fa-solid fa-microphone mr-1.5 text-purple-600" aria-hidden="true" />{speaker.trim() || "Speaker name"}</span>}
              {type === "video" && <span><i className="fa-solid fa-list-ol mr-1.5 text-sky-600" aria-hidden="true" />{lessons ? `${lessons} lessons` : "Video series"}</span>}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-950"><i className="fa-solid fa-circle-question text-emerald-800" aria-hidden="true" />How to get a YouTube link</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-emerald-900">
            <li>Open the video, playlist or audio on YouTube or YouTube Music.</li>
            <li>Tap the <strong>Share</strong> button.</li>
            <li>Tap <strong>Copy link</strong>.</li>
            <li>Come back here and paste it into the link box.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
