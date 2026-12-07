import { publicClient } from "@/lib/supabase/public";
import type { Article, MediaItem, MediaType } from "@/lib/types";

export async function getMedia(type: MediaType): Promise<MediaItem[]> {
  const db = publicClient();
  if (!db) return [];
  const order = type === "radio" ? "air_date" : "created_at";
  const { data } = await db.from("media_items").select("*").eq("type", type).eq("published", true).order(order, { ascending: false });
  return (data ?? []) as MediaItem[];
}

export async function getArticles(): Promise<Article[]> {
  const db = publicClient();
  if (!db) return [];
  const { data } = await db.from("articles").select("*").eq("published", true).order("published_at", { ascending: false });
  return (data ?? []) as Article[];
}

export async function getArticle(slug: string): Promise<Article | null> {
  const db = publicClient();
  if (!db) return null;
  const { data } = await db.from("articles").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Article | null) ?? null;
}

export async function getMediaItem(id: string): Promise<MediaItem | null> {
  const db = publicClient();
  if (!db) return null;
  const { data } = await db.from("media_items").select("*").eq("id", id).eq("published", true).maybeSingle();
  return (data as MediaItem | null) ?? null;
}
