import { heroBackground } from "@/lib/site";

export default function PageHero({ icon, title, text, image }: { icon: string; title: string; text: string; image: string }) {
  return (
    <section
      className="relative overflow-hidden bg-emerald-950 text-white py-16 sm:py-24"
      style={{ backgroundImage: heroBackground(image), backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-emerald-950/55 to-emerald-950/80" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-400/15 backdrop-blur-sm text-amber-400 flex items-center justify-center"><i className={`fa-solid ${icon} text-2xl`} /></div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight drop-shadow-sm">{title}</h1>
        <p className="max-w-2xl mx-auto text-emerald-50/90 text-base sm:text-lg">{text}</p>
      </div>
    </section>
  );
}
