import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Article } from "@/lib/types";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { getCategoryNames } from "@/lib/data";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };

export default async function ArticleEditorPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;
  const categories = await getCategoryNames(await createClient(), "article");
  let item: Article | null = null;
  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("articles").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    item = data as Article;
  }
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link href="/admin/articles" className="text-sm font-semibold text-emerald-800 hover:underline"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />Back to Articles</Link>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{item ? "Edit article" : "Write an article"}</h2>
      </div>
      <ArticleForm key={item?.id ?? "new"} item={item} error={error} categories={categories} />
    </div>
  );
}
