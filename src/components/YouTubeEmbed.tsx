import { embedSrc } from "@/lib/site";

export default function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  const src = url ? embedSrc(url) : null;
  return (
    <div className="aspect-video rounded-2xl overflow-hidden bg-emerald-950 border border-slate-200 shadow-md">
      {src ? (
        <iframe
          className="w-full h-full"
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-emerald-100 p-6">
          <i className="fa-brands fa-youtube text-5xl text-amber-400 mb-3" />
          <p className="font-semibold">Coming soon</p>
          <p className="text-sm text-emerald-200/80">This lesson will appear here once its YouTube link is added.</p>
        </div>
      )}
    </div>
  );
}
