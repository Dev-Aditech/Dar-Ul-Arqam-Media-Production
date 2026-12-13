"use client";
import Link from "next/link";
import { useState } from "react";
import { saveBook } from "@/lib/actions";
import { driveFileId } from "@/lib/site";
import type { Book } from "@/lib/types";
import BookCover from "@/components/BookCover";

const input = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900";
const lbl = "block text-sm font-bold text-slate-800";

export function BookForm({ item, error, categories }: { item: Book | null; error?: string; categories: string[] }) {
  const options = item && !categories.includes(item.category) ? [item.category, ...categories] : categories;
  const [url, setUrl] = useState(item?.url ?? "");
  const [title, setTitle] = useState(item?.title ?? "");
  const [published, setPublished] = useState(item?.published ?? true);
  const fileId = url.trim() ? driveFileId(url) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form action={saveBook} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-8">
        <input type="hidden" name="id" value={item?.id ?? ""} />
        {error && (
          <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <i className="fa-solid fa-circle-exclamation mt-0.5 text-rose-600" aria-hidden="true" />
            <div><p className="font-bold">Please check the form</p><p className="mt-0.5">{error}</p></div>
          </div>
        )}

        <div>
          <label htmlFor="title" className={lbl}>Book title <span className="text-rose-600">*</span></label>
          <input id="title" name="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Al-Arba'oon An-Nawawiyyah" className={input} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="author" className={lbl}>Author</label>
            <input id="author" name="author" defaultValue={item?.author ?? ""} placeholder="e.g. Imam An-Nawawi" className={input} />
          </div>
          <div>
            <label htmlFor="category" className={lbl}>Category <span className="text-rose-600">*</span></label>
            <select id="category" name="category" required defaultValue={item?.category ?? options[0]} className={input}>
              {options.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="url" className={lbl}>Google Drive link to the PDF <span className="text-rose-600">*</span></label>
          <input id="url" name="url" type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://drive.google.com/file/d/..." className={input} />
          {url.trim() && (
            <p className={`mt-1.5 text-xs font-semibold ${fileId ? "text-emerald-700" : "text-rose-700"}`}>
              <i className={`fa-solid ${fileId ? "fa-circle-check" : "fa-circle-xmark"} mr-1.5`} aria-hidden="true" />
              {fileId ? "Link looks good." : "This is not a Google Drive file link. Folder links do not work."}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="description" className={lbl}>Short description</label>
          <textarea id="description" name="description" rows={4} defaultValue={item?.description ?? ""} placeholder="What the book is about, in a few sentences..." className={input} />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="published" checked={published} onChange={(e) => setPublished(e.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 accent-emerald-900" />
            <span className="text-sm font-semibold text-slate-800">Show on the website (untick to keep as a draft)</span>
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <Link href="/admin/books" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</Link>
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
            <i className="fa-solid fa-check text-amber-400" aria-hidden="true" /><span>{item ? "Save changes" : "Save book"}</span>
          </button>
        </div>
      </form>

      <div className="space-y-6 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Cover preview</p>
          <div className="mx-auto mt-4 max-w-[10rem]">
            <BookCover key={url} url={url} title={title || "Book title"} className="aspect-[3/4] rounded-xl shadow-md ring-1 ring-slate-200" />
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">The cover is the first page of the PDF.</p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-950"><i className="fa-solid fa-circle-question text-emerald-800" aria-hidden="true" />How to get the Drive link</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-emerald-900">
            <li>Upload the PDF to Google Drive.</li>
            <li>Right-click the file and choose <strong>Share</strong>.</li>
            <li>Under General access, choose <strong>Anyone with the link</strong> and keep it on <strong>Viewer</strong>.</li>
            <li>Click <strong>Copy link</strong> and paste it here.</li>
          </ol>
          <p className="mt-3 text-xs font-semibold text-emerald-950">If you skip step 3, visitors will see &ldquo;You need access&rdquo;.</p>
        </div>
      </div>
    </div>
  );
}
