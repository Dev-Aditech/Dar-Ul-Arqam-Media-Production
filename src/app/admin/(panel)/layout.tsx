import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/actions";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/login");

  const { count } = await supabase.from("service_requests").select("*", { count: "exact", head: true }).eq("status", "new");
  const email = typeof data.claims.email === "string" ? data.claims.email : "admin";

  return (
    <AdminShell adminEmail={email} newRequestsCount={count ?? 0} signOutAction={signOut}>
      {children}
    </AdminShell>
  );
}
