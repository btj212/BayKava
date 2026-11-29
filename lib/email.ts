/** Comma-separated inboxes that receive wholesale inquiries and order requests. Kept out of the repo. */
const OWNER_RECIPIENTS = (process.env.ORDER_NOTIFY_TO ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const FROM = process.env.RESEND_FROM ?? "Bay Kava <wholesale@baykava.com>";

export type SendResult = { ok: true } | { ok: false; status: number; reason: string };

/** Sends a plain-text email to the owner's inboxes through Resend. */
export async function emailOwner(subject: string, text: string, replyTo?: string): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, status: 503, reason: "RESEND_API_KEY is not set" };
  if (OWNER_RECIPIENTS.length === 0) return { ok: false, status: 503, reason: "ORDER_NOTIFY_TO is not set" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: OWNER_RECIPIENTS, subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!res.ok) return { ok: false, status: 502, reason: `Resend ${res.status}: ${await res.text()}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, status: 502, reason: err instanceof Error ? err.message : "Resend request failed" };
  }
}
