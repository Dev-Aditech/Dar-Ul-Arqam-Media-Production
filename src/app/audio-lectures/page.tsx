import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AudioList from "@/components/AudioList";
import { getMedia } from "@/lib/data";

export const metadata: Metadata = { title: "Audio Lectures" };
export const revalidate = 60;

export default async function Page() {
  const items = await getMedia("audio");
  return (
    <>
      <PageHero image="audio" icon="fa-headphones" title="Audio Lectures" text="Listen on the go, at your own pace." />
      <section className="py-14 sm:py-20"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><AudioList items={items} /></div></section>
    </>
  );
}
