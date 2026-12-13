import Link from "next/link";
import { saveArticle } from "@/lib/actions";
import type { Article } from "@/lib/types";

const input = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900";
const lbl = "block text-sm font-bold text-slate-800";

export function ArticleForm({ item, error, categories }: { item: Article | null; error?: string; categories: string[] }) {
  const options = item && !categories.includes(item.category) ? [item.category, ...categories] : categories;
  return (
    <form action={saveArticle} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <input type="hidden" name="id" value={item?.id ?? ""} />

      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          <i className="fa-solid fa-circle-exclamation mt-0.5 text-rose-600" aria-hidden="true" />
          <div><p className="font-bold">Please check the article</p><p className="mt-0.5">{error}</p></div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={lbl}>Category <span className="text-rose-600">*</span></label>
          <select id="category" name="category" defaultValue={item?.category ?? options[0]} className={input}>
            {options.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="published_at" className={lbl}>Date <span className="text-rose-600">*</span></label>
          <input id="published_at" name="published_at" type="date" required defaultValue={item?.published_at ?? new Date().toISOString().slice(0, 10)} className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="title" className={lbl}>Article title <span className="text-rose-600">*</span></label>
        <input id="title" name="title" required defaultValue={item?.title} placeholder="e.g. The Virtue of Seeking Beneficial Knowledge" className={input} />
      </div>

      <div>
        <label htmlFor="excerpt" className={lbl}>Short summary</label>
        <textarea id="excerpt" name="excerpt" rows={2} defaultValue={item?.excerpt ?? ""} placeholder="One or two sentences shown on the article card..." className={input} />
      </div>

      <div>
        <label htmlFor="arabic" className={lbl}>Arabic text (optional)</label>
        <textarea id="arabic" name="arabic" dir="rtl" lang="ar" rows={4} defaultValue={item?.arabic ?? ""} placeholder="اكتب النص العربي هنا..." className={`${input} font-arabic bg-amber-50/30 text-xl leading-loose`} />
      </div>

      <div>
        <label htmlFor="body" className={lbl}>Full article text <span className="text-rose-600">*</span></label>
        <textarea id="body" name="body" dir="auto" rows={12} required defaultValue={item?.body} placeholder="Write your article here..." className={`${input} leading-relaxed`} />
        <p className="mt-1.5 text-xs text-slate-500">Leave an empty line between paragraphs.</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="published" defaultChecked={item?.published ?? true} className="mt-1 h-4 w-4 rounded border-slate-300 accent-emerald-900" />
          <span className="text-sm font-semibold text-slate-800">Show on the website (untick to keep as a draft)</span>
        </label>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
        <Link href="/admin/articles" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Cancel</Link>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
          <i className="fa-solid fa-check text-amber-400" aria-hidden="true" /><span>{item ? "Save changes" : "Save article"}</span>
        </button>
      </div>
    </form>
  );
}
