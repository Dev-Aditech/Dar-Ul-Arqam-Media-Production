import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/site";
import { getArticle, getArticles } from "@/lib/data";
import { shareMetadata } from "@/lib/share-meta";
import ShareButton from "@/components/ShareButton";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article" };
  return shareMetadata({
    title: article.title,
    description: article.excerpt ?? article.body.replace(/\s+/g, " ").slice(0, 160),
    path: `/stories/${slug}`,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const shareText = `Read "${article.title}" on Dar Ul-Arqam Media Production`;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <Link href="/stories" className="text-sm font-semibold text-emerald-800 hover:text-emerald-600"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />All stories & Hadith</Link>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900">{article.category}</span>
          <span className="text-slate-500">{formatDate(article.published_at)}</span>
        </div>
        <ShareButton path={`/stories/${slug}`} title={article.title} text={shareText} />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">{article.title}</h1>
      {article.arabic && (
        <p dir="rtl" lang="ar" className="font-arabic text-3xl sm:text-4xl text-emerald-900 text-center leading-loose my-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-100 whitespace-pre-line">{article.arabic}</p>
      )}
      <div dir="auto" className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
        {article.body.split(/\n\s*\n/).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
      </div>

      <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <p className="font-bold text-emerald-950">Found this beneficial? Share it with others.</p>
        <ShareButton path={`/stories/${slug}`} title={article.title} text={shareText} />
      </div>
    </article>
  );
}