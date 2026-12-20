import { z } from "zod";

import type {
  ContactFieldErrors,
  ContactFieldKey,
  ContactFormValues,
  ContactSubmitResult,
} from "@/features/contact/types/contact.types";

const CONTACT_ENDPOINT = "/api/contact";
const REQUEST_TIMEOUT_MS = 10000;

const ALLOWED_FIELD_KEYS = new Set<string>([
  "intent",
  "name",
  "email",
  "organization",
  "budgetOrCompensation",
  "message",
  "website",
]);

const apiResponseSchema = z.object({
  ok: z.boolean(),
  message: z.string(),
  fieldErrors: z.record(z.string(), z.string()).optional(),
});

function pickFieldErrors(
  rawErrors: Record<string, string> | undefined,
): ContactFieldErrors | undefined {
  if (!rawErrors) return undefined;
  const result: ContactFieldErrors = {};
  for (const [key, value] of Object.entries(rawErrors)) {
    if (ALLOWED_FIELD_KEYS.has(key)) {
      result[key as ContactFieldKey] = value;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

export async function submitContactInquiry(
  payload: ContactFormValues,
): Promise<ContactSubmitResult> {
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    const raw: unknown = await response.json().catch(() => null);
    const parsed = apiResponseSchema.safeParse(raw);

    if (parsed.success) {
      return {
        ok: response.ok && parsed.data.ok,
        message: parsed.data.message,
        fieldErrors: pickFieldErrors(parsed.data.fieldErrors),
        rateLimited: response.status === 429,
      };
    }

    if (response.status === 429) {
      return {
        ok: false,
        message: "Too many inquiries sent recently. Please wait 15 minutes and try again.",
        rateLimited: true,
      };
    }

    return {
      ok: false,
      message: "Unable to send your inquiry right now. Please try again or email directly.",
    };
  } catch {
    return {
      ok: false,
      message: "Connection interrupted. Check your network and try submitting again.",
    };
  }
}
