import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { MediaItem } from "@/lib/types";
import { MediaList } from "@/components/admin/MediaList";

type Props = { searchParams: Promise<{ type?: string }> };

export default async function MediaListPage({ searchParams }: Props) {
  const { type = "all" } = await searchParams;
  const supabase = await createClient();
  const items = ((await supabase.from("media_items").select("*").order("created_at", { ascending: false })).data ?? []) as MediaItem[];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Lectures & Radio</h2>
          <p className="text-sm text-slate-500">Open a series to see all its videos, or add and update lectures and radio programs.</p>
        </div>
        <Link href="/admin/media/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
          <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" /><span>Add new</span>
        </Link>
      </div>
      <MediaList items={items} initialType={type} />
    </div>
  );
}
