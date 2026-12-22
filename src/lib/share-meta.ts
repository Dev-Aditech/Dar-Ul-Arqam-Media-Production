import type { Metadata } from "next";

// Title, description and picture shown when a page link is shared on WhatsApp, Facebook, X and so on
export function shareMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const desc = description.length > 180 ? `${description.slice(0, 177)}...` : description;
  const img = image ?? "/images/og-default.png";
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { title, description: desc, url: path, type: "website", siteName: "Dar Ul-Arqam Media Production", images: [{ url: img }] },
    twitter: { card: "summary_large_image", title, description: desc, images: [img] },
  };
}