import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  checkRateLimit,
  computeSubmissionFingerprint,
  escapeHtml,
  isDuplicateSubmission,
  recordSubmissionFingerprint,
} from "@/lib/submission-guard";

const ALLOWED_CATEGORIES = new Set([
  "Software",
  "AI/ML",
  "Hardware",
  "IoT/Robotics",
  "Other",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FORM_FILL_MS = 1200;

interface SubmitPayload {
  name?: unknown;
  email?: unknown;
  category?: unknown;
  idea?: unknown;
  companyWebsite?: unknown;
  formLoadedAt?: unknown;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  let body: SubmitPayload;
  try {
    body = (await req.json()) as SubmitPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // 1. Spam protection: honeypot check
  if (
    typeof body.companyWebsite === "string" &&
    body.companyWebsite.trim().length > 0
  ) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  // 2. Spam protection: bot-speed check
  if (typeof body.formLoadedAt === "number") {
    const elapsed = Date.now() - body.formLoadedAt;
    if (elapsed >= 0 && elapsed < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        {
          ok: false,
          error: "Submission sent too quickly. Please review and try again.",
        },
        { status: 400 }
      );
    }
  }

  // 3. Rate limiting per IP
  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: rate.retryAfterSeconds
          ? { "Retry-After": String(rate.retryAfterSeconds) }
          : undefined,
      }
    );
  }

  // 4. Input validation
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const idea = typeof body.idea === "string" ? body.idea.trim() : "";
  const rawCategory =
    typeof body.category === "string" ? body.category.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Name must be between 2 and 100 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (idea.length < 15 || idea.length > 5000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Project idea must be between 15 and 5000 characters.",
      },
      { status: 400 }
    );
  }

  if (rawCategory && !ALLOWED_CATEGORIES.has(rawCategory)) {
    return NextResponse.json(
      { ok: false, error: "Invalid category selection." },
      { status: 400 }
    );
  }

  const category = rawCategory || "Not specified";

  // 5. Duplicate submission prevention
  const fingerprint = computeSubmissionFingerprint(email, idea);
  if (isDuplicateSubmission(fingerprint)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "This exact inquiry was already received recently. Please wait a few minutes before resubmitting.",
      },
      { status: 409 }
    );
  }

  // 6. Verify Resend configuration (never fake success)
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_your_api_key_here") {
    console.error("[BuildForME] RESEND_API_KEY is not configured.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured on the server yet. Please reach out directly at adityamandre133@gmail.com.",
      },
      { status: 503 }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "adityamandre133@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "BuildForME <onboarding@resend.dev>";

  const timestampIso = new Date().toISOString();
  const timestampReadable = new Date().toUTCString();

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCategory = escapeHtml(category);
  const safeIdea = escapeHtml(idea).replace(/\n/g, "<br />");

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[BuildForME] New Project Inquiry — ${name} (${category})`,
      text: [
        "New Project Inquiry — BuildForME",
        "==================================",
        `Name:      ${name}`,
        `Email:     ${email}`,
        `Category:  ${category}`,
        `Timestamp: ${timestampIso} (${timestampReadable})`,
        "",
        "Project Idea:",
        idea,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#060608; color:#f4f4f6; padding:32px; border-radius:12px;">
          <p style="font-family:monospace; font-size:12px; color:#60a5fa; letter-spacing:0.1em; text-transform:uppercase; margin:0 0 12px;">
            BuildForME // New Project Inquiry
          </p>
          <h1 style="font-size:22px; margin:0 0 24px; color:#ffffff;">${safeName} wants to build something</h1>
          <table style="width:100%; border-collapse:collapse; margin-bottom:24px; font-size:14px;">
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#9ca3af; width:120px;">Name</td>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#ffffff;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#9ca3af;">Email</td>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#ffffff;"><a href="mailto:${safeEmail}" style="color:#60a5fa;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#9ca3af;">Category</td>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#ffffff;">${safeCategory}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#9ca3af;">Timestamp</td>
              <td style="padding:10px 0; border-bottom:1px solid #1e2028; color:#d1d5db; font-family:monospace; font-size:12px;">${timestampIso}</td>
            </tr>
          </table>
          <div style="background:#0c0d10; border:1px solid #1e2028; border-radius:8px; padding:18px;">
            <p style="font-family:monospace; font-size:11px; color:#9ca3af; text-transform:uppercase; letter-spacing:0.08em; margin:0 0 10px;">
              Project Idea
            </p>
            <p style="margin:0; line-height:1.6; color:#f4f4f6; font-size:15px;">${safeIdea}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[BuildForME] Resend error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service could not deliver this message right now. Please try again or email adityamandre133@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    recordSubmissionFingerprint(fingerprint);

    return NextResponse.json({
      ok: true,
      id: data?.id ?? "delivered",
      timestamp: timestampIso,
    });
  } catch (err) {
    console.error("[BuildForME] Unexpected email delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unexpected error while delivering your inquiry. Please email adityamandre133@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
