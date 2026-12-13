import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBook, getBooks } from "@/lib/data";
import { driveDownload, driveFileId, driveOpen, drivePreview } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getBooks()).map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book?.title ?? "Book" };
}

export default async function BookPage({ params }: Props) {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) notFound();
  const fileId = driveFileId(book.url);
  if (!fileId) notFound();

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/library" className="text-sm font-semibold text-emerald-800 hover:text-emerald-600"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />Back to the library</Link>

        <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">{book.category}</span>
            <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl" dir="auto">{book.title}</h1>
            {book.author && <p className="mt-1 text-slate-500" dir="auto">{book.author}</p>}
            {book.description && <p className="mt-3 max-w-2xl text-slate-600" dir="auto">{book.description}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={driveDownload(fileId)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-900"><i className="fa-solid fa-download" aria-hidden="true" />Download PDF</a>
            <a href={driveOpen(fileId)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"><i className="fa-solid fa-up-right-from-square" aria-hidden="true" />Open full screen</a>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
          <iframe src={drivePreview(fileId)} title={book.title} loading="lazy" allow="fullscreen" className="h-[75vh] min-h-[28rem] w-full" />
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">If the book does not appear, use the Download PDF button.</p>
      </div>
    </section>
  );
}
