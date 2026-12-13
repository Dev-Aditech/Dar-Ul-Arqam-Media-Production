export type MediaType = "video" | "audio" | "radio";

export type MediaItem = {
  id: string;
  type: MediaType;
  title: string;
  description: string | null;
  url: string;
  station: string | null;
  air_date: string | null;
  category: string | null;
  speaker: string | null;
  lessons: number | null;
  published: boolean;
  created_at: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string | null;
  arabic: string | null;
  body: string;
  published: boolean;
  published_at: string;
  created_at: string;
};

export type ServiceRequest = {
  id: string;
  name: string;
  phone: string;
  service: string | null;
  message: string;
  status: "new" | "contacted" | "done";
  created_at: string;
};

export type PlaylistVideo = { id: string; title: string; thumb: string };

export type Book = {
  id: string;
  title: string;
  author: string | null;
  category: string;
  description: string | null;
  url: string;
  published: boolean;
  created_at: string;
};

export type Category = { id: string; kind: "book" | "article"; name: string; created_at: string };
