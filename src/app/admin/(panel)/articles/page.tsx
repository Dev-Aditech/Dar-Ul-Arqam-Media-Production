import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Article } from "@/lib/types";
import { ArticleList } from "@/components/admin/ArticleList";
import { getCategoryNames } from "@/lib/data";

type Props = { searchParams: Promise<{ category?: string }> };

export default async function ArticlesListPage({ searchParams }: Props) {
  const { category = "All" } = await searchParams;
  const supabase = await createClient();
  const items = ((await supabase.from("articles").select("*").order("published_at", { ascending: false })).data ?? []) as Article[];

  const categories = await getCategoryNames(supabase, "article");
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Articles</h2>
          <p className="text-sm text-slate-500">Publish Hadith explanations and stories from Islamic history.</p>
        </div>
        <Link href="/admin/articles/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
          <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" /><span>Write an article</span>
        </Link>
      </div>
      <ArticleList items={items} initialCategory={category} categories={categories} />
    </div>
  );
}
