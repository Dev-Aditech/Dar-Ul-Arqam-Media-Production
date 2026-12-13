import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/types";
import { CategoryManager, type CategoryRow } from "@/components/admin/CategoryManager";

type Props = { searchParams: Promise<{ error?: string; ok?: string }> };

export default async function CategoriesPage({ searchParams }: Props) {
  const { error, ok } = await searchParams;
  const supabase = await createClient();

  const [cats, books, articles] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase.from("books").select("category"),
    supabase.from("articles").select("category"),
  ]);

  const rows = (kind: "book" | "article", used: { category: string }[]): CategoryRow[] =>
    ((cats.data ?? []) as Category[])
      .filter((c) => c.kind === kind)
      .map((c) => ({ id: c.id, name: c.name, count: used.filter((u) => u.category === c.name).length }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Categories</h2>
        <p className="text-sm text-slate-500">Add, rename or delete the categories used for books and articles.</p>
      </div>

      {cats.error && (
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          The categories table is not ready yet. In Supabase, open the SQL Editor and run the file <strong>supabase/categories.sql</strong>, then refresh this page.
        </p>
      )}
      {error && <p role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"><i className="fa-solid fa-circle-exclamation mt-0.5" aria-hidden="true" />{error}</p>}
      {ok && <p role="status" className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"><i className="fa-solid fa-circle-check mt-0.5" aria-hidden="true" />{ok}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryManager kind="book" title="eBook categories" hint="Shown as tabs on the library page." unit="book" rows={rows("book", (books.data ?? []) as { category: string }[])} />
        <CategoryManager kind="article" title="Article categories" hint="Shown as tabs on the Stories & Hadith page." unit="article" rows={rows("article", (articles.data ?? []) as { category: string }[])} />
      </div>

      <p className="text-xs text-slate-500">Renaming a category updates every book or article that uses it. A category that is still in use cannot be deleted.</p>
    </div>
  );
}
