import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BookGrid from "@/components/BookGrid";
import { getBooks } from "@/lib/data";

export const metadata: Metadata = {
  title: "eBook Library",
  description: "Read and download Islamic books online: Hadith, Aqeedah, Seerah, Fiqh, Fataawaa and Women's Corner.",
};
export const revalidate = 60;

export default async function Page() {
  const books = await getBooks();
  return (
    <>
      <PageHero image="library" icon="fa-book" title="Online Islamic eBook Library" text="Beneficial knowledge at your fingertips. Read. Learn. Understand. Benefit." />
      <section className="py-14 sm:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><BookGrid books={books} /></div></section>
    </>
  );
}
