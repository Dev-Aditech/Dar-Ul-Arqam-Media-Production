import type { PlaylistVideo } from "@/lib/types";
import { parseYouTube, playlistIdOf } from "@/lib/site";

// Lists the videos of a YouTube playlist. Needs YOUTUBE_API_KEY in .env.local.
// Returns null when the key is missing or YouTube does not answer, so pages can fall back to the embedded player.
export async function getPlaylistVideos(playlistId: string, max = 200): Promise<{ videos: PlaylistVideo[]; total: number } | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;

  const videos: PlaylistVideo[] = [];
  let total = 0;
  let token = "";
  try {
    for (let page = 0; page < Math.ceil(max / 50); page++) {
      const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
      url.searchParams.set("part", "snippet");
      url.searchParams.set("playlistId", playlistId);
      url.searchParams.set("maxResults", "50");
      url.searchParams.set("key", key);
      if (token) url.searchParams.set("pageToken", token);

      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (!res.ok) break;
      const data = await res.json();
      total = data.pageInfo?.totalResults ?? total;

      for (const item of data.items ?? []) {
        const sn = item.snippet;
        const id = sn?.resourceId?.videoId as string | undefined;
        if (!id || sn.title === "Private video" || sn.title === "Deleted video") continue;
        videos.push({ id, title: sn.title, thumb: sn.thumbnails?.medium?.url ?? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` });
      }
      token = data.nextPageToken ?? "";
      if (!token) break;
    }
  } catch {
    // fall through with whatever we have
  }
  return videos.length ? { videos, total: total || videos.length } : null;
}

// A picture for share previews: the thumbnail of the video (or of the first video in a playlist)
export async function thumbnailFor(url: string): Promise<string | undefined> {
  let id: string | null = null;
  const list = playlistIdOf(url);
  if (list) {
    const result = await getPlaylistVideos(list, 50);
    id = result?.videos[0]?.id ?? null;
  } else {
    const ref = parseYouTube(url);
    if (ref?.kind === "video") id = ref.id;
  }
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined;
}