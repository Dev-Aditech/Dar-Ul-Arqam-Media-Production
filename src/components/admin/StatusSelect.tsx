"use client";
import { setRequestStatus } from "@/lib/actions";

export default function StatusSelect({ id, status }: { id: string; status: string }) {
  return (
    <form action={setRequestStatus}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        aria-label="Request status"
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold"
      >
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="done">Done</option>
      </select>
    </form>
  );
}
