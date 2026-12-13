"use client";
import { Analytics } from "@vercel/analytics/next";

// Counts visitors on Vercel. Admin pages are never counted.
export default function AnalyticsClient() {
  return <Analytics beforeSend={(event) => (event.url.includes("/admin") ? null : event)} />;
}
