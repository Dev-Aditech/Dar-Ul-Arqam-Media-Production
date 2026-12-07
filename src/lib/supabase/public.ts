import { createClient } from "@supabase/supabase-js";

// Read-only client for public pages. Returns null if Supabase is not configured yet,
// so the site still builds and shows "coming soon" messages.
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
