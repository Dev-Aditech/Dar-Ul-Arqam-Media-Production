export const SITE = {
  name: "Dar Ul-Arqam",
  tagline: "Media Production",
  // Set NEXT_PUBLIC_REALITYPAY_URL in .env.local once the live address is known
  phone: "0915 511 8848",
  phoneRaw: "09155118848",
  realityPayUrl: process.env.NEXT_PUBLIC_REALITYPAY_URL ?? "http://localhost:3001",
};

export const NAV = [
  { href: "/video-lectures", label: "Video Lectures", icon: "fa-video" },
  { href: "/audio-lectures", label: "Audio Lectures", icon: "fa-headphones" },
  { href: "/radio", label: "Radio", icon: "fa-tower-broadcast" },
  { href: "/stories", label: "Stories & Hadith", icon: "fa-book-open" },
  { href: "/services", label: "Services", icon: "fa-pen-nib" },
  { href: "/contact", label: "Contact", icon: "fa-envelope" },
];

export const STATIONS = [
  { name: "Crown FM", freq: "101.5" },
  { name: "Orisun FM", freq: "89.5" },
  { name: "Oodua FM", freq: "90.9" },
  { name: "Great FM", freq: "94.5" },
];

export const SERVICES = [
  "Flyers & Posters", "Business Cards", "Banners & Flex", "Logos & Branding",
  "Certificates", "Invitations", "ID Card Design", "School & Academic Materials",
  "Islamic Programme Materials", "Stickers & Labels", "Booklets & Documents",
  "Colour & B/W Printing", "Photocopying & Scanning", "Lamination", "Binding",
  "Typing & Editing", "Arabic Typesetting (Full Tashkeel)", "Yorùbá Typesetting (Tone Marks)",
  "Radio Advert & Jingle Production",
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/* ---------- YouTube helpers ---------- */
export type YouTubeRef = { kind: "playlist" | "video"; id: string; music: boolean };

export function parseYouTube(url: string): YouTubeRef | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") {
      const id = u.pathname.slice(1);
      return id ? { kind: "video", id, music: false } : null;
    }
    if (!u.hostname.endsWith("youtube.com")) return null;
    const music = u.hostname === "music.youtube.com";
    const v = u.searchParams.get("v");
    const list = u.searchParams.get("list");
    if (v) return { kind: "video", id: v, music };
    if (list) return { kind: "playlist", id: list, music };
    return null;
  } catch {
    return null;
  }
}

// Regular YouTube links play inside the site. YouTube Music links cannot be embedded.
export function embedSrc(url: string): string | null {
  const ref = parseYouTube(url);
  if (!ref || ref.music) return null;
  return ref.kind === "playlist"
    ? `https://www.youtube.com/embed/videoseries?list=${ref.id}`
    : `https://www.youtube.com/embed/${ref.id}`;
}

/* ---------- Hero backgrounds ----------
   Built-in artwork: /public/images/hero/<name>.svg
   Your own photo: /public/images/hero/<name>.jpg (shown first when present) */
export function heroBackground(name: string) {
  return `url(/images/hero/${name}.jpg), url(/images/hero/${name}.svg)`;
}

// Returns the playlist ID from a YouTube link, if the link points to a playlist
export function playlistIdOf(url: string): string | null {
  try {
    const list = new URL(url).searchParams.get("list");
    return list && !list.startsWith("RD") ? list : null;
  } catch {
    return null;
  }
}
