import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const clientIp = getClientIdentifier(request.headers);
  const limit = checkRateLimit(clientIp);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many submissions in a short period. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && key !== "website" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot hits so automated bots do not learn why they were dropped
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out. Your message has been sent.",
    });
  }

  const { website: _honeypot, ...payload } = parsed.data;
  void _honeypot;

  const result = await sendContactEmail(payload);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: result.message },
      { status: result.code === "UNCONFIGURED" ? 503 : 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you for reaching out. Your message has been delivered.",
  });
}
