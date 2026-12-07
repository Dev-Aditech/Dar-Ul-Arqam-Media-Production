import type { ReactNode } from "react";

export type BadgeVariant = "video" | "audio" | "radio" | "published" | "draft" | "hadith" | "story" | "new" | "contacted" | "done";

const STYLES: Record<BadgeVariant, string> = {
  video: "bg-sky-50 text-sky-800 border-sky-200",
  audio: "bg-purple-50 text-purple-800 border-purple-200",
  radio: "bg-amber-50 text-amber-900 border-amber-200",
  published: "bg-emerald-50 text-emerald-800 border-emerald-200",
  draft: "bg-slate-100 text-slate-600 border-slate-200",
  hadith: "bg-emerald-50 text-emerald-900 border-emerald-200",
  story: "bg-amber-50 text-amber-900 border-amber-200",
  new: "bg-amber-100 text-amber-950 border-amber-300",
  contacted: "bg-sky-50 text-sky-800 border-sky-200",
  done: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export const MEDIA_ICON = { video: "fa-video", audio: "fa-headphones", radio: "fa-radio" } as const;

export function Badge({ variant, children, icon }: { variant: BadgeVariant; children: ReactNode; icon?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${STYLES[variant]}`}>
      {icon && <i className={`fa-solid ${icon} text-[10px]`} aria-hidden="true" />}
      {children}
    </span>
  );
}

export const statusBadge = (published: boolean) => (
  <Badge variant={published ? "published" : "draft"}>{published ? "Published" : "Draft"}</Badge>
);
