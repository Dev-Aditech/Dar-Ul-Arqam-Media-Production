"use client";
import { useState } from "react";
import { driveFileId, driveThumb } from "@/lib/site";

// Shows the first page of the PDF as a cover. Falls back to a plain green cover if Google does not give one.
export default function BookCover({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  const id = driveFileId(url);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-emerald-800 to-emerald-950 ${className}`}>
      {id && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={driveThumb(id)} alt={`Cover of ${title}`} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center text-amber-300">
          <i className="fa-solid fa-book-quran text-3xl" aria-hidden="true" />
          <span className="line-clamp-3 text-xs font-bold text-emerald-50" dir="auto">{title}</span>
        </div>
      )}
    </div>
  );
}
