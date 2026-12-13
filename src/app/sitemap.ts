import type { MetadataRoute } from "next";
import { NAV } from "@/lib/site";
import { getArticles, getBooks } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", ...NAV.map((n) => n.href)].map((p) => ({ url: `${base}${p}` }));
  const articles = (await getArticles()).map((a) => ({ url: `${base}/stories/${a.slug}`, lastModified: a.published_at }));
  const books = (await getBooks()).map((b) => ({ url: `${base}/library/${b.id}`, lastModified: b.created_at }));
  return [...pages, ...articles, ...books];
}
