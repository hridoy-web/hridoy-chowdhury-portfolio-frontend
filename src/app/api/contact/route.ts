import { NextResponse } from "next/server";

import { contactSchema } from "@/features/contact/schemas/contact.schema";
import type { ContactFieldErrors, ContactFieldKey } from "@/features/contact/types/contact.types";
import { serverEnv } from "@/lib/env";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 16_384;
const RESEND_API_URL = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 5000;
const DEFAULT_FROM_EMAIL = "Portfolio Contact <onboarding@resend.dev>";

const BASE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
} as const;

const KNOWN_FIELDS = new Set<string>([
  "intent",
  "name",
  "email",
  "organization",
  "budgetOrCompensation",
  "message",
]);

function stripHtmlAndControlChars(value: string, allowNewlines: boolean): string {
  const withoutScripts = value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, " ")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, " ");
  const withoutTags = withoutScripts.replace(/<[^>]*>/g, " ");
  const withoutControls = allowNewlines
    ? withoutTags.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : withoutTags.replace(/[\u0000-\u001F\u007F]/g, " ");

  return allowNewlines
    ? withoutControls
        .replace(/\r\n?/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    : withoutControls.replace(/\s+/g, " ").trim();
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: extraHeaders ? { ...BASE_HEADERS, ...extraHeaders } : BASE_HEADERS,
  });
}

export async function POST(request: Request) {
  try {
    const clientIp = extractClientIp(request.headers);
    const rateLimit = checkRateLimit(`contact:${clientIp}`, {
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          ok: false,
          message: "Too many inquiries from this address. Please wait 15 minutes and try again.",
        },
        429,
        { "Retry-After": String(rateLimit.retryAfterSeconds) },
      );
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse({ ok: false, message: "Unsupported content type." }, 415);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, message: "Request payload is too large." }, 413);
    }

    const rawText = await request.text();
    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, message: "Request payload is too large." }, 413);
    }

    let rawBody: unknown;
    try {
      rawBody = JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, message: "Invalid JSON payload." }, 400);
    }

    // Silent success for bots triggering the hidden honeypot
    if (
      isPlainRecord(rawBody) &&
      typeof rawBody.website === "string" &&
      rawBody.website.trim().length > 0
    ) {
      return jsonResponse({ ok: true, message: "Inquiry received." }, 200);
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: ContactFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && KNOWN_FIELDS.has(key) && !fieldErrors[key as ContactFieldKey]) {
          fieldErrors[key as ContactFieldKey] = issue.message;
        }
      }

      return jsonResponse(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        400,
      );
    }

    const data = parsed.data;
    if (typeof data.website === "string" && data.website.trim().length > 0) {
      return jsonResponse({ ok: true, message: "Inquiry received." }, 200);
    }

    const sanitized = {
      intent: data.intent,
      name: stripHtmlAndControlChars(data.name, false),
      email: stripHtmlAndControlChars(data.email, false),
      organization: data.organization
        ? stripHtmlAndControlChars(data.organization, false)
        : undefined,
      budgetOrCompensation: data.budgetOrCompensation
        ? stripHtmlAndControlChars(data.budgetOrCompensation, false)
        : undefined,
      message: stripHtmlAndControlChars(data.message, true),
    };

    const postSanitizeErrors: ContactFieldErrors = {};
    if (sanitized.name.length < 2) {
      postSanitizeErrors.name = "Name must contain at least 2 plain-text characters.";
    }
    if (sanitized.message.length < 15) {
      postSanitizeErrors.message = "Message must contain at least 15 plain-text characters.";
    }

    if (Object.keys(postSanitizeErrors).length > 0) {
      return jsonResponse(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: postSanitizeErrors,
        },
        400,
      );
    }

    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = serverEnv;

    if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
      const intentLabel =
        sanitized.intent === "role" ? "Role Inquiry" : "Client Project Inquiry";
      const lines = [
        `Type: ${intentLabel}`,
        `Name: ${sanitized.name}`,
        `Reply-To: ${sanitized.email}`,
        sanitized.organization ? `Organization: ${sanitized.organization}` : null,
        sanitized.budgetOrCompensation
          ? `Budget / Compensation: ${sanitized.budgetOrCompensation}`
          : null,
        "",
        "Message:",
        sanitized.message,
      ].filter((line): line is string => line !== null);

      let resendResponse: Response;
      try {
        resendResponse = await fetch(RESEND_API_URL, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: CONTACT_FROM_EMAIL ?? DEFAULT_FROM_EMAIL,
            to: [CONTACT_TO_EMAIL],
            reply_to: sanitized.email,
            subject: `[Portfolio] ${intentLabel} from ${sanitized.name}`,
            text: lines.join("\n"),
          }),
          signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
        });
      } catch {
        return jsonResponse(
          {
            ok: false,
            message:
              "Email delivery timed out. Please try again or email directly.",
          },
          503,
        );
      }

      if (!resendResponse.ok) {
        return jsonResponse(
          {
            ok: false,
            message:
              "Email delivery is temporarily unavailable. Please try again or email directly.",
          },
          503,
        );
      }

      return jsonResponse(
        {
          ok: true,
          message: "Inquiry sent. Expect a direct reply within 24 hours.",
        },
        200,
      );
    }

    // Log sanitized non-PII confirmation when external mail is unconfigured
    console.info(
      JSON.stringify({
        event: "contact_inquiry_accepted",
        intent: sanitized.intent,
        hasOrganization: Boolean(sanitized.organization),
        hasBudgetOrCompensation: Boolean(sanitized.budgetOrCompensation),
      }),
    );

    return jsonResponse(
      {
        ok: true,
        message: "Inquiry received. Expect a direct reply within 24 hours.",
      },
      200,
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: "Unable to process your inquiry right now. Please try again later.",
      },
      500,
    );
  }
}
