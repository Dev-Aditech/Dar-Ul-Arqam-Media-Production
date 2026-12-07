import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="font-arabic text-4xl text-amber-600">دار الأرقم</p>
      <h1 className="text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="text-slate-600">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="inline-flex px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold transition-all">Back to home</Link>
    </section>
  );
}
