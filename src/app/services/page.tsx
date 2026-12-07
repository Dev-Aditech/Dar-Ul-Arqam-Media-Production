import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { SERVICES } from "@/lib/site";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return (
    <>
      <PageHero image="services" icon="fa-pen-nib" title="Graphics Design & Printing" text="Creative, neat and professional work, including Arabic typesetting with full tashkeel and Yorùbá typesetting with tone marks." />
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">What we do</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-800">
                  <i className="fa-solid fa-check text-emerald-700" />{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900 mb-5">Request a quote</h2>
            <RequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
