import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/lib/site";
import { getArticles, getBooks, getMedia } from "@/lib/data";

const base = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = NAV.map((n) => ({ url: `${base}${n.href === "/" ? "" : n.href}` }));
  const articles = (await getArticles()).map((a) => ({ url: `${base}/stories/${a.slug}`, lastModified: a.published_at }));
  const books = (await getBooks()).map((b) => ({ url: `${base}/library/${b.id}`, lastModified: b.created_at }));
  const [videos, audios] = await Promise.all([getMedia("video"), getMedia("audio")]);
  const media = [
    ...videos.map((m) => ({ url: `${base}/video-lectures/${m.id}`, lastModified: m.created_at })),
    ...audios.map((m) => ({ url: `${base}/audio-lectures/${m.id}`, lastModified: m.created_at })),
  ];
  return [...pages, ...articles, ...books, ...media];
}