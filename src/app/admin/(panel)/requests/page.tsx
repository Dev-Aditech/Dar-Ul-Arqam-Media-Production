import { createClient } from "@/lib/supabase/server";
import type { ServiceRequest } from "@/lib/types";
import { RequestList } from "@/components/admin/RequestList";

type Props = { searchParams: Promise<{ status?: string }> };

export default async function RequestsInboxPage({ searchParams }: Props) {
  const { status = "all" } = await searchParams;
  const supabase = await createClient();
  const items = ((await supabase.from("service_requests").select("*").order("created_at", { ascending: false })).data ?? []) as ServiceRequest[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Requests inbox</h2>
        <p className="text-sm text-slate-500">Messages and quote requests sent by visitors to your website.</p>
      </div>
      <RequestList items={items} initialStatus={status} />
    </div>
  );
}
