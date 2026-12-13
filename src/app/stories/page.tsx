import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import StoriesList from "@/components/StoriesList";
import { getArticles, getPublicCategories } from "@/lib/data";

export const metadata: Metadata = { title: "Stories & Hadith" };
export const revalidate = 60;

export default async function Page() {
  const [items, categories] = await Promise.all([getArticles(), getPublicCategories("article")]);
  return (
    <>
      <PageHero image="stories" icon="fa-book-open" title="Stories & Hadith" text="The story of Islam and the Hadith, explained in clear words." />
      <section className="py-14 sm:py-20"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"><StoriesList items={items} categories={categories} /></div></section>
    </>
  );
}
