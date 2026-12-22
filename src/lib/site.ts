export const SITE = {
  name: "Dar Ul-Arqam",
  tagline: "Media Production",
  // Set NEXT_PUBLIC_REALITYPAY_URL in .env.local once the live address is known
  phone: "0915 511 8848",
  phoneRaw: "09155118848",
  officeLine: "0815 403 0705",
  officeLineRaw: "08154030705",
  emails: ["darularqammediaproductions@gmail.com", "darularqamdawahtv@gmail.com"],
  offices: [
    { name: "Head Office", address: "Office 4, Orita Bashorun International Market, Ibadan, Oyo State" },
    { name: "Osun Branch Office", address: "Shop 12, Faderera Shopping Complex, behind Bovas Filling Station, Oduduwa College Road, Sabo, Ile-Ife, Osun State" },
  ],
  // Add the owner's social media links below. Empty ones are hidden automatically.
  social: { facebook: "", instagram: "", youtube: "", telegram: "", tiktok: "", x: "" } as Record<string, string>,
  realityPayUrl: process.env.NEXT_PUBLIC_REALITYPAY_URL ?? "http://localhost:3001",
};

const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
// The live address. Shared links and share previews always use it, even while you test on your own computer.
export const SITE_URL = envUrl && !/localhost|127\.0\.0\.1/.test(envUrl) ? envUrl : "https://darularqammediaproduction.vercel.app";

export const NAV = [
  { href: "/", label: "Home", icon: "fa-house" },
  { href: "/video-lectures", label: "Videos", icon: "fa-video" },
  { href: "/audio-lectures", label: "Audio", icon: "fa-headphones" },
  { href: "/radio", label: "Radio", icon: "fa-tower-broadcast" },
  { href: "/library", label: "PDF Library", icon: "fa-file-pdf" },
  { href: "/stories", label: "Article Library", icon: "fa-book-open" },
  { href: "/services", label: "Services", icon: "fa-pen-nib" },
  { href: "/about", label: "About", icon: "fa-circle-info" },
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
// Add a page name here (for example "home") after saving public/images/hero/home.jpg to use your own photo.
// Pages not listed keep the built-in drawn background.
const HERO_PHOTOS: string[] = [];

export function heroBackground(name: string) {
  return HERO_PHOTOS.includes(name)
    ? `url(/images/hero/${name}.jpg), url(/images/hero/${name}.svg)`
    : `url(/images/hero/${name}.svg)`;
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

/* ---------- Social links ---------- */
const SOCIAL_META: Record<string, { label: string; icon: string }> = {
  facebook: { label: "Facebook", icon: "fa-facebook-f" },
  instagram: { label: "Instagram", icon: "fa-instagram" },
  youtube: { label: "YouTube", icon: "fa-youtube" },
  telegram: { label: "Telegram", icon: "fa-telegram" },
  tiktok: { label: "TikTok", icon: "fa-tiktok" },
  x: { label: "X (Twitter)", icon: "fa-x-twitter" },
};

export function socialLinks() {
  return Object.entries(SITE.social)
    .filter(([key, url]) => url && SOCIAL_META[key])
    .map(([key, url]) => ({ key, url, ...SOCIAL_META[key] }));
}

/* ---------- Sample work (Services page gallery) ----------
   Replace these with real photos: save them in public/images/work/ and edit the list. */
export const WORK = [
  { src: "/images/work/flyer.svg", title: "Islamic programme flyer", category: "Flyers & Posters", ratio: "aspect-[3/4]" },
  { src: "/images/work/business-card.svg", title: "Business card", category: "Business Cards", ratio: "aspect-[35/22]" },
  { src: "/images/work/certificate.svg", title: "Certificate of achievement", category: "Certificates", ratio: "aspect-[10/7]" },
  { src: "/images/work/banner.svg", title: "Flex banner", category: "Banners & Flex", ratio: "aspect-[20/7]" },
  { src: "/images/work/booklet-cover.svg", title: "Booklet cover", category: "Booklets & Documents", ratio: "aspect-[3/4]" },
  { src: "/images/work/typesetting.svg", title: "Arabic and Yorùbá typesetting", category: "Typesetting", ratio: "aspect-[7/5]" },
];

// Opens the address in Google Maps
export const mapsLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/* ---------- eBook library (Google Drive) ---------- */
export const BOOK_CATEGORIES = ["Hadith Books", "Aqeedah Books", "Seerah Books", "Fiqh Books", "Fataawaa", "Women's Corner", "Other Islamic Materials"];

// Finds the file ID in a Google Drive file link. Folder links are not accepted.
export function driveFileId(url: string): string | null {
  try {
    const u = new URL(url.trim());
    if (u.hostname !== "drive.google.com" && u.hostname !== "docs.google.com") return null;
    if (u.pathname.includes("/folders/")) return null;
    const m = u.pathname.match(/\/d\/([A-Za-z0-9_-]{10,})/);
    const id = m?.[1] ?? u.searchParams.get("id");
    return id && /^[A-Za-z0-9_-]{10,}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export const drivePreview = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
export const driveDownload = (id: string) => `https://drive.google.com/uc?export=download&id=${id}`;
export const driveThumb = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w480`;
export const driveOpen = (id: string) => `https://drive.google.com/file/d/${id}/view`;