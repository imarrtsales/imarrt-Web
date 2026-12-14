import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  EMAIL_PATTERN,
  ENQUIRY_CATEGORIES,
  ENQUIRY_LIMITS,
  type EnquiryField,
} from "@/helper/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type JsonBody = Record<string, unknown>;

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

/** Single-line text for email headers (subject etc.). */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const reply = (status: number, message: string) =>
  NextResponse.json({ success: status < 400, message }, { status });

// ── Basic rate limiting ────────────────────────────────────────────────
// Best effort: in-memory, per server instance. Stops a single visitor from
// flooding the inbox; use a shared store (e.g. Upstash) for stricter limits.
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing forever.
  if (hits.size > 5000) {
    hits.forEach((times, key) => {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    });
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** Reads a string field, trims it, and enforces its max length. */
function field(body: JsonBody, key: EnquiryField) {
  const raw = body[key];
  const value = typeof raw === "string" ? raw.trim() : "";
  return { value, tooLong: value.length > ENQUIRY_LIMITS[key] };
}

export async function POST(req: Request) {
  let body: JsonBody;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return reply(400, "Invalid request.");
    }
    body = parsed as JsonBody;
  } catch {
    return reply(400, "Invalid request.");
  }

  // Honeypot filled in → almost certainly a bot. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return reply(200, "Email sent successfully.");
  }

  if (isRateLimited(clientIp(req))) {
    return reply(
      429,
      "Too many enquiries in a short time. Please wait a few minutes or contact us on WhatsApp."
    );
  }

  const keys = Object.keys(ENQUIRY_LIMITS) as EnquiryField[];
  const data = {} as Record<EnquiryField, string>;
  for (const key of keys) {
    const { value, tooLong } = field(body, key);
    if (tooLong) {
      return reply(400, `The ${key} field is too long.`);
    }
    data[key] = value;
  }

  const { name, email, phone, company, address, quantity, message } = data;
  const category = (ENQUIRY_CATEGORIES as readonly string[]).includes(
    String(body.category)
  )
    ? String(body.category)
    : "Not specified";

  if (!name || !email) {
    return reply(400, "Please enter your name and email address.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return reply(400, "Please enter a valid email address.");
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.EMAIL_TO;
  const emailFrom = process.env.EMAIL_FROM || "onboarding@resend.dev";

  if (!resendApiKey || !emailTo) {
    // Log the detail for the developer; keep the visitor message generic.
    console.error(
      "Contact form: RESEND_API_KEY and/or EMAIL_TO are not set. See .env.example."
    );
    return reply(
      500,
      "Our enquiry form is temporarily unavailable. Please email or WhatsApp us instead."
    );
  }

  const fields: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Company", company],
    ["Address", address],
    ["Category", category],
    ["Quantity", quantity],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;background:#f2f2f2;padding:24px;">
      <div style="max-width:560px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e8e8e8;">
        <div style="background:#111111;padding:32px;text-align:center;">
          <h1 style="margin:0;color:#F5C800;font-size:28px;">iMarrt</h1>
          <p style="margin:6px 0 0;color:#ffffff80;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
            New Enquiry Received
          </p>
        </div>

        <div style="padding:32px;">
          <h2 style="font-size:16px;margin:0 0 20px;color:#111;border-bottom:2px solid #F5C800;padding-bottom:10px;">
            Contact Details
          </h2>

          <table role="presentation" style="width:100%;border-collapse:collapse;">
            ${fields
              .map(
                ([key, val]) => `
              <tr>
                <td style="width:120px;background:#f5f5f5;padding:12px;font-size:12px;font-weight:bold;color:#777;border-bottom:1px solid #eee;">
                  ${escapeHtml(key)}
                </td>
                <td style="background:#fafafa;padding:12px;font-size:14px;color:#111;border-bottom:1px solid #eee;">
                  ${val ? escapeHtml(val) : "—"}
                </td>
              </tr>`
              )
              .join("")}
          </table>

          <div style="margin-top:18px;">
            <strong>Message</strong>
            <div style="margin-top:8px;background:#fafafa;padding:14px;line-height:1.7;">
              ${message ? escapeHtml(message).replaceAll("\n", "<br />") : "—"}
            </div>
          </div>
        </div>

        <div style="background:#f9f9f9;padding:16px;text-align:center;font-size:12px;color:#999;">
          Sent via the enquiry form on imarrt.com
        </div>
      </div>
    </div>
  `;

  const text = [
    "New enquiry from imarrt.com",
    "",
    ...fields.map(([key, val]) => `${key}: ${val || "—"}`),
    "",
    "Message:",
    message || "—",
  ].join("\n");

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: `iMarrt Enquiry <${emailFrom}>`,
      to: emailTo.split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: email,
      subject: oneLine(`New Enquiry — ${name} (${company || "Individual"})`),
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      return reply(
        502,
        "We couldn't send your enquiry right now. Please try again or contact us on WhatsApp."
      );
    }

    return reply(200, "Email sent successfully.");
  } catch (error) {
    console.error("Email send error:", error);
    return reply(
      500,
      "We couldn't send your enquiry right now. Please try again or contact us on WhatsApp."
    );
  }
}
