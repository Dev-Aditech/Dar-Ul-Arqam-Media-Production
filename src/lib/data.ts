import { publicClient } from "@/lib/supabase/public";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_CATEGORIES, type CategoryKind } from "@/lib/categories";
import type { Article, Book, MediaItem, MediaType } from "@/lib/types";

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

export async function getBooks(): Promise<Book[]> {
  const db = publicClient();
  if (!db) return [];
  const { data } = await db.from("books").select("*").eq("published", true).order("created_at", { ascending: false });
  return (data ?? []) as Book[];
}

export async function getBook(id: string): Promise<Book | null> {
  const db = publicClient();
  if (!db) return null;
  const { data } = await db.from("books").select("*").eq("id", id).eq("published", true).maybeSingle();
  return (data as Book | null) ?? null;
}

// Category names for books or articles. Falls back to the defaults until the categories table exists.
export async function getCategoryNames(db: SupabaseClient | null, kind: CategoryKind): Promise<string[]> {
  if (!db) return DEFAULT_CATEGORIES[kind];
  const { data, error } = await db.from("categories").select("name").eq("kind", kind).order("name");
  if (error || !data || data.length === 0) return DEFAULT_CATEGORIES[kind];
  return data.map((r) => r.name as string);
}

export const getPublicCategories = (kind: CategoryKind) => getCategoryNames(publicClient(), kind);
