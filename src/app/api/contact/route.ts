import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, contactReasons } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const json = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields.", issues: z.flattenError(parsed.error).fieldErrors }, { status: 400 });
  }

  const { name, email, company, reason, message, website } = parsed.data;
  // Honeypot filled → pretend success so bots don't learn anything.
  if (website) return NextResponse.json({ ok: true });

  // Limit only well-formed submissions, so a typo doesn't burn someone's quota.
  const limit = await rateLimit(`ip:${clientIp(req)}`);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many messages — please try again in a few minutes, or book a call instead." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((limit.reset - Date.now()) / 1000)) } },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  const reasonLabel = contactReasons.find((r) => r.value === reason)?.label ?? reason;
  const text = [`From: ${name} <${email}>`, company ? `Company: ${company}` : null, `About: ${reasonLabel}`, "", message]
    .filter((l) => l !== null)
    .join("\n");

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email not configured — message logged instead:\n" + text);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL missing");
    return NextResponse.json({ error: "Email delivery isn't configured. Please use the email address on the page." }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Portfolio: ${reasonLabel} — ${name}${company ? ` (${company})` : ""}`,
    text,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "Couldn't deliver the message. Please try again or email me directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
