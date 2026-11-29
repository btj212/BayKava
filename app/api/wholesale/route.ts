import { emailOwner } from "@/lib/email";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Emails a wholesale inquiry to the owner through Resend. Fails loudly so the form never fakes a confirmation. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const business = clean(body.business, 160);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const sample = body.sample === true;

  if (!name || !business || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please fill in your name, business and a valid email." }, { status: 400 });
  }

  const text = [
    "New wholesale inquiry from baykava.com",
    "",
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    `Free sample requested: ${sample ? "Yes" : "No"}`,
    "",
    "Message:",
    message || "(none)",
  ].join("\n");

  const result = await emailOwner(`Wholesale inquiry: ${business}${sample ? " (sample requested)" : ""}`, text, email);
  if (!result.ok) {
    console.error("Wholesale email failed", result.reason);
    const error = result.status === 503 ? "Wholesale inquiries are not connected yet." : "Your inquiry could not be sent.";
    return Response.json({ error }, { status: result.status });
  }
  return Response.json({ ok: true });
}
