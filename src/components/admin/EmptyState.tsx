import Link from "next/link";

export function EmptyState({ icon = "fa-folder-open", title = "Nothing here yet", description, actionLabel, actionHref }: {
  icon?: string; title?: string; description: string; actionLabel?: string; actionHref?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
        <i className={`fa-solid ${icon} text-2xl`} aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-extrabold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
          <i className="fa-solid fa-plus text-xs text-amber-400" aria-hidden="true" />{actionLabel}
        </Link>
      )}
    </div>
  );
}
