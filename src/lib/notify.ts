type NewRequest = { name: string; phone: string; service: string | null; message: string };

// Sends an instant alert when a visitor submits a request.
// Telegram and email are both optional: set the keys in .env.local to turn each one on.
// A failed alert never blocks the visitor's request.
export async function notifyNewRequest(r: NewRequest) {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const text = `New request on the Dar Ul-Arqam website\n\nName: ${r.name}\nPhone: ${r.phone}\nService: ${r.service ?? "General message"}\n\n${r.message}\n\nOpen inbox: ${base}/admin/requests`;
  const jobs: Promise<unknown>[] = [];

  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_CHAT_ID;
  if (tgToken && tgChat) {
    jobs.push(fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: tgChat, text }),
      signal: AbortSignal.timeout(5000),
    }));
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  if (resendKey && to) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Dar Ul-Arqam <onboarding@resend.dev>", to: [to], subject: `New request from ${r.name}`, text }),
      signal: AbortSignal.timeout(5000),
    }));
  }

  await Promise.allSettled(jobs);
}
