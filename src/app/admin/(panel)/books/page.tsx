import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Book } from "@/lib/types";
import { BookList } from "@/components/admin/BookList";
import { getCategoryNames } from "@/lib/data";

export default async function BooksPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("books").select("*").order("created_at", { ascending: false });
  const items = (data ?? []) as Book[];
  const categories = await getCategoryNames(supabase, "book");

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">eBook library</h2>
          <p className="text-sm text-slate-500">Add PDF books using their Google Drive links.</p>
        </div>
        <Link href="/admin/books/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
          <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" /><span>Add a book</span>
        </Link>
      </div>
      {error && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">The books table is not ready yet. In Supabase, open the SQL Editor and run the file <strong>supabase/books.sql</strong>.</p>}
      <BookList items={items} categories={categories} />
    </div>
  );
}
