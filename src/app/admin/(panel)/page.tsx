import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { timeAgo } from "@/lib/format";
import type { Article, MediaItem, ServiceRequest } from "@/lib/types";
import { StatCard } from "@/components/admin/StatCard";
import { Badge, statusBadge, type BadgeVariant } from "@/components/admin/Badge";
import { EmptyState } from "@/components/admin/EmptyState";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const count = async (table: string, col?: string, val?: string) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (col && val) q = q.eq(col, val);
    return (await q).count ?? 0;
  };

  const [video, audio, radio, articleCount, bookCount, newRequests, reqRes, mediaRes, artRes] = await Promise.all([
    count("media_items", "type", "video"), count("media_items", "type", "audio"), count("media_items", "type", "radio"),
    count("articles"), count("books"), count("service_requests", "status", "new"),
    supabase.from("service_requests").select("*").order("created_at", { ascending: false }).limit(5),
    supabase.from("media_items").select("*").order("created_at", { ascending: false }).limit(5),
    supabase.from("articles").select("*").order("created_at", { ascending: false }).limit(5),
  ]);

  const requests = (reqRes.data ?? []) as ServiceRequest[];
  const recent = [
    ...((mediaRes.data ?? []) as MediaItem[]).map((m) => ({ id: m.id, title: m.title, variant: m.type as BadgeVariant, label: m.type as string, published: m.published, created: m.created_at, href: `/admin/media/${m.id}` })),
    ...((artRes.data ?? []) as Article[]).map((a) => ({ id: a.id, title: a.title, variant: (a.category === "Hadith" ? "hadith" : "story") as BadgeVariant, label: a.category as string, published: a.published, created: a.created_at, href: `/admin/articles/${a.id}` })),
  ].sort((a, b) => b.created.localeCompare(a.created)).slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600">Dar Ul-Arqam control centre</p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">Assalamu alaikum</h2>
          <p className="mt-1 text-sm text-slate-500">Manage your lectures, radio programs, articles and visitor requests.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/admin/media/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
            <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" /><span>Add lecture or radio program</span>
          </Link>
          <Link href="/admin/books/new" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
            <i className="fa-solid fa-book text-xs text-emerald-800" aria-hidden="true" /><span>Add a book</span>
          </Link>
          <Link href="/admin/articles/new" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2">
            <i className="fa-solid fa-pen-nib text-xs text-emerald-800" aria-hidden="true" /><span>Write an article</span>
          </Link>
        </div>
      </div>

      <section aria-label="Overview" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Video series" value={video} icon="fa-video" href="/admin/media?type=video" />
        <StatCard label="Audio lectures" value={audio} icon="fa-headphones" href="/admin/media?type=audio" />
        <StatCard label="Radio programs" value={radio} icon="fa-radio" href="/admin/media?type=radio" />
        <StatCard label="Articles" value={articleCount} icon="fa-book-open" href="/admin/articles" />
        <StatCard label="Books" value={bookCount} icon="fa-book" href="/admin/books" />
        <StatCard label="New requests" value={newRequests} icon="fa-inbox" href="/admin/requests?status=new" highlight={newRequests > 0} subtitle={newRequests > 0 ? "Needs your reply" : "All caught up"} />
      </section>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-emerald-950"><i className="fa-solid fa-circle-question text-emerald-800" aria-hidden="true" />Posting this week&rsquo;s content</h3>
        <ol className="mt-3 grid gap-3 text-sm text-emerald-950 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl bg-white p-4"><strong>1. Radio program</strong><br />Click &ldquo;Add lecture or radio program&rdquo;, choose <em>Radio program</em>, pick the station and date, paste the YouTube link, and save.</li>
          <li className="rounded-xl bg-white p-4"><strong>2. Lecture</strong><br />Same button. Choose <em>Video series</em> for a YouTube playlist, or <em>Audio lecture</em> for one audio.</li>
          <li className="rounded-xl bg-white p-4"><strong>3. Book (PDF)</strong><br />Click &ldquo;Add a book&rdquo;, paste the Google Drive link (shared as <em>Anyone with the link</em>), choose the category, and save.</li>
          <li className="rounded-xl bg-white p-4"><strong>4. Story or Hadith</strong><br />Click &ldquo;Write an article&rdquo;, type the text (Arabic goes in its own box), and save. Untick the box to keep it as a draft.</li>
        </ol>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-extrabold text-slate-900">Recent requests</h3>
            <Link href="/admin/requests" className="text-xs font-bold text-emerald-800 hover:underline">View all</Link>
          </div>
          {requests.length === 0 ? (
            <div className="pt-4"><EmptyState icon="fa-inbox" description="No visitor messages or quote requests have arrived yet." /></div>
          ) : (
            <ul className="divide-y divide-slate-100 pt-2">
              {requests.map((r) => (
                <li key={r.id} className="py-3.5 first:pt-2 last:pb-0">
                  <Link href="/admin/requests" className="flex items-center justify-between gap-3 rounded-xl p-1.5 transition hover:bg-slate-50">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">{r.name}</p>
                      <p className="truncate text-xs text-slate-600">{r.service ?? "General message"}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">{timeAgo(r.created_at)}</p>
                    </div>
                    <Badge variant={r.status}>{r.status}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-extrabold text-slate-900">Recently added content</h3>
            <Link href="/admin/media" className="text-xs font-bold text-emerald-800 hover:underline">Manage all</Link>
          </div>
          {recent.length === 0 ? (
            <div className="pt-4"><EmptyState icon="fa-folder-open" description="Start by adding a lecture, radio program or article." actionLabel="Add content" actionHref="/admin/media/new" /></div>
          ) : (
            <ul className="divide-y divide-slate-100 pt-2">
              {recent.map((c) => (
                <li key={c.id} className="py-3.5 first:pt-2 last:pb-0">
                  <Link href={c.href} className="flex items-center justify-between gap-3 rounded-xl p-1.5 transition hover:bg-slate-50">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">{c.title}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2"><Badge variant={c.variant}>{c.label}</Badge>{statusBadge(c.published)}</div>
                    </div>
                    <i className="fa-solid fa-chevron-right text-xs text-slate-400" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
