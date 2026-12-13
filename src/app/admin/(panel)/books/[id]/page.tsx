import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Book } from "@/lib/types";
import { BookForm } from "@/components/admin/BookForm";
import { getCategoryNames } from "@/lib/data";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };

export default async function BookEditorPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;
  const categories = await getCategoryNames(await createClient(), "book");
  let item: Book | null = null;
  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("books").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    item = data as Book;
  }
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/books" className="text-sm font-semibold text-emerald-800 hover:underline"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />Back to the library</Link>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{item ? "Edit book" : "Add a book"}</h2>
      </div>
      <BookForm key={item?.id ?? "new"} item={item} error={error} categories={categories} />
    </div>
  );
}
