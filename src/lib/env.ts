import { z } from "zod";

const optionalNonEmptyString = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().min(1).optional(),
);

const optionalEmail = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.email().optional(),
);

const serverEnvSchema = z.object({
  NODE_ENV: z
    .union([z.literal("development"), z.literal("test"), z.literal("production")])
    .default("development"),
  RESEND_API_KEY: optionalNonEmptyString,
  CONTACT_TO_EMAIL: optionalEmail,
  CONTACT_FROM_EMAIL: optionalNonEmptyString,
});

export type ServerEnv = Readonly<z.output<typeof serverEnvSchema>>;

function parseServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  });

  if (parsed.success) {
    return Object.freeze(parsed.data);
  }

  // Fallback safely when optional delivery env is malformed
  return Object.freeze({
    NODE_ENV: process.env.NODE_ENV === "production" ? "production" : "development",
    RESEND_API_KEY: undefined,
    CONTACT_TO_EMAIL: undefined,
    CONTACT_FROM_EMAIL: undefined,
  });
}

export const serverEnv: ServerEnv = parseServerEnv();
