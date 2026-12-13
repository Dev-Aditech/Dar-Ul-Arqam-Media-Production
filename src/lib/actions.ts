"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { STATIONS, driveFileId, parseYouTube } from "@/lib/site";
import { getCategoryNames } from "@/lib/data";
import type { CategoryKind } from "@/lib/categories";
import { notifyNewRequest } from "@/lib/notify";

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const refresh = () => revalidatePath("/", "layout");

async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/login");
  return supabase;
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "article";

/* ---------- Auth ---------- */
export async function signIn(_prev: { error?: string } | null, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: text(formData, "email"), password: String(formData.get("password") ?? "") });
  if (error) return { error: "Wrong email or password." };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

/* ---------- Media (video, audio, radio) ---------- */
export async function saveMedia(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const back = `/admin/media/${id || "new"}`;
  const fail = (msg: string) => redirect(`${back}?error=${encodeURIComponent(msg)}`);

  const type = text(formData, "type");
  const title = text(formData, "title");
  const url = text(formData, "url");
  if (!["video", "audio", "radio"].includes(type)) fail("Choose a type.");
  if (!title) fail("Please enter a title.");
  if (!parseYouTube(url)) fail("Paste a valid YouTube or YouTube Music link.");

  const station = text(formData, "station");
  const airDate = text(formData, "air_date");
  if (type === "radio") {
    if (!STATIONS.some((s) => s.name === station)) fail("Choose the radio station.");
    if (!airDate) fail("Choose the air date.");
  }

  const lessons = Number(text(formData, "lessons"));
  const row = {
    type,
    title,
    description: text(formData, "description") || null,
    url,
    category: text(formData, "category") || null,
    speaker: type === "audio" ? text(formData, "speaker") || null : null,
    station: type === "radio" ? station : null,
    air_date: type === "radio" ? airDate : null,
    lessons: type === "video" && lessons > 0 ? Math.floor(lessons) : null,
    published: formData.get("published") === "on",
  };

  const { error } = id ? await supabase.from("media_items").update(row).eq("id", id) : await supabase.from("media_items").insert(row);
  if (error) fail("Could not save. Please try again.");
  refresh();
  redirect("/admin/media");
}

export async function deleteMedia(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("media_items").delete().eq("id", text(formData, "id"));
  refresh();
  redirect("/admin/media");
}

/* ---------- Articles ---------- */
export async function saveArticle(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const back = `/admin/articles/${id || "new"}`;
  const fail = (msg: string) => redirect(`${back}?error=${encodeURIComponent(msg)}`);

  const title = text(formData, "title");
  const body = String(formData.get("body") ?? "").trim();
  const category = text(formData, "category");
  if (!title) fail("Please enter a title.");
  if (!body) fail("Please write the article text.");
  if (!(await getCategoryNames(supabase, "article")).includes(category)) fail("Choose a category.");

  const row = {
    title,
    category,
    excerpt: text(formData, "excerpt") || null,
    arabic: text(formData, "arabic") || null,
    body,
    published: formData.get("published") === "on",
    published_at: text(formData, "published_at") || new Date().toISOString().slice(0, 10),
  };

  // The web address (slug) is created once from the title and never changes after that
  const { error } = id
    ? await supabase.from("articles").update(row).eq("id", id)
    : await supabase.from("articles").insert({ ...row, slug: `${slugify(title)}-${Date.now().toString(36).slice(-4)}` });
  if (error) fail("Could not save. If you just added a new category, run supabase/categories.sql in Supabase first.");
  refresh();
  redirect("/admin/articles");
}

export async function deleteArticle(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("articles").delete().eq("id", text(formData, "id"));
  refresh();
  redirect("/admin/articles");
}

/* ---------- Books (eBook library) ---------- */
export async function saveBook(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const back = `/admin/books/${id || "new"}`;
  const fail = (msg: string) => redirect(`${back}?error=${encodeURIComponent(msg)}`);

  const title = text(formData, "title");
  const url = text(formData, "url");
  const category = text(formData, "category");
  if (!title) fail("Please enter the book title.");
  if (!(await getCategoryNames(supabase, "book")).includes(category)) fail("Choose a category.");
  if (!driveFileId(url)) fail("Paste a Google Drive link to the PDF file. It should look like drive.google.com/file/d/... (folder links do not work).");

  const row = {
    title,
    author: text(formData, "author") || null,
    category,
    description: text(formData, "description") || null,
    url,
    published: formData.get("published") === "on",
  };
  const { error } = id ? await supabase.from("books").update(row).eq("id", id) : await supabase.from("books").insert(row);
  if (error) fail("Could not save. Did you run the books.sql step in Supabase?");
  refresh();
  redirect("/admin/books");
}

export async function deleteBook(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("books").delete().eq("id", text(formData, "id"));
  refresh();
  redirect("/admin/books");
}

/* ---------- Categories (eBooks and articles) ---------- */
const itemTable = (kind: string) => (kind === "book" ? "books" : "articles");
const done = (type: "error" | "ok", msg: string): never => redirect(`/admin/categories?${type}=${encodeURIComponent(msg)}`);
const cleanName = (v: string) => v.replace(/\s+/g, " ").trim();

export async function addCategory(formData: FormData) {
  const supabase = await requireAdmin();
  const kind = text(formData, "kind") as CategoryKind;
  const name = cleanName(text(formData, "name"));
  if (kind !== "book" && kind !== "article") return done("error", "Unknown category type.");
  if (!name || name.length > 60) return done("error", "Enter a name of up to 60 letters.");

  const { data: existing } = await supabase.from("categories").select("name").eq("kind", kind);
  if ((existing ?? []).some((r) => String(r.name).toLowerCase() === name.toLowerCase())) return done("error", `"${name}" already exists.`);

  const { error } = await supabase.from("categories").insert({ kind, name });
  if (error) return done("error", "Could not add it. Did you run supabase/categories.sql in Supabase?");
  refresh();
  return done("ok", `Added "${name}".`);
}

export async function renameCategory(formData: FormData) {
  const supabase = await requireAdmin();
  const id = text(formData, "id");
  const name = cleanName(text(formData, "name"));
  const { data: row } = await supabase.from("categories").select("*").eq("id", id).maybeSingle();
  if (!row) return done("error", "Category not found.");
  if (!name || name.length > 60) return done("error", "Enter a name of up to 60 letters.");
  if (name === row.name) return done("ok", "No change made.");

  const { data: others } = await supabase.from("categories").select("name").eq("kind", row.kind).neq("id", id);
  if ((others ?? []).some((r) => String(r.name).toLowerCase() === name.toLowerCase())) return done("error", `"${name}" already exists.`);

  const { error } = await supabase.from("categories").update({ name }).eq("id", id);
  if (error) return done("error", "Could not rename it. Please try again.");
  // Items store the category name, so move them to the new name too
  await supabase.from(itemTable(row.kind)).update({ category: name }).eq("category", row.name);
  refresh();
  return done("ok", `Renamed "${row.name}" to "${name}".`);
}

export async function deleteCategory(formData: FormData) {
  const supabase = await requireAdmin();
  const { data: row } = await supabase.from("categories").select("*").eq("id", text(formData, "id")).maybeSingle();
  if (!row) return done("error", "Category not found.");

  const { count } = await supabase.from(itemTable(row.kind)).select("*", { count: "exact", head: true }).eq("category", row.name);
  if (count) return done("error", `"${row.name}" is used by ${count} item${count === 1 ? "" : "s"}. Rename it, or move those items to another category first.`);

  await supabase.from("categories").delete().eq("id", row.id);
  refresh();
  return done("ok", `Deleted "${row.name}".`);
}

/* ---------- Requests ---------- */
export async function setRequestStatus(formData: FormData) {
  const supabase = await requireAdmin();
  const status = text(formData, "status");
  if (["new", "contacted", "done"].includes(status)) {
    await supabase.from("service_requests").update({ status }).eq("id", text(formData, "id"));
  }
  revalidatePath("/admin", "layout");
}

export async function deleteRequest(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("service_requests").delete().eq("id", text(formData, "id"));
  revalidatePath("/admin", "layout");
}

// Public: used by the quote and contact forms
export async function submitRequest(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  if (text(formData, "website")) return { ok: true }; // hidden field filled by bots
  const name = text(formData, "name");
  const phone = text(formData, "phone");
  const message = text(formData, "message");
  if (!name || phone.length < 5 || !message) return { ok: false, error: "Please fill in your name, phone number and message." };
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return { ok: false, error: "The site is not connected to its database yet." };

  const supabase = await createClient();
  const row = {
    name: name.slice(0, 120),
    phone: phone.slice(0, 30),
    service: text(formData, "service") || null,
    message: message.slice(0, 2000),
  };
  const { error } = await supabase.from("service_requests").insert(row);
  if (error) return { ok: false, error: "Could not send your request. Please try again." };
  await notifyNewRequest(row);
  revalidatePath("/admin", "layout");
  return { ok: true };
}
