import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { MediaItem } from "@/lib/types";
import { MediaForm } from "@/components/admin/MediaForm";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };

export default async function MediaEditorPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;
  let item: MediaItem | null = null;
  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("media_items").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    item = data as MediaItem;
  }
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/media" className="text-sm font-semibold text-emerald-800 hover:underline"><i className="fa-solid fa-arrow-left mr-2" aria-hidden="true" />Back to Lectures & Radio</Link>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{item ? "Edit lecture or radio program" : "Add lecture or radio program"}</h2>
      </div>
      <MediaForm key={item?.id ?? "new"} item={item} error={error} />
    </div>
  );
}
