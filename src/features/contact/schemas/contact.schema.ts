import { z } from "zod";

import { CONTACT_INTENTS } from "@/features/contact/types/contact.types";

const intentSchema = z.union(
  [z.literal(CONTACT_INTENTS.role), z.literal(CONTACT_INTENTS.project)],
  { error: "Select an inquiry type." },
);

export const contactSchema = z.strictObject({
  intent: intentSchema,
  name: z
    .string({ error: "Enter your name." })
    .trim()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(80, { error: "Name must be 80 characters or fewer." }),
  email: z
    .string({ error: "Enter your email address." })
    .trim()
    .max(120, { error: "Email must be 120 characters or fewer." })
    .pipe(z.email({ error: "Enter a valid email address." })),
  organization: z
    .string()
    .trim()
    .max(100, { error: "Organization must be 100 characters or fewer." })
    .optional(),
  budgetOrCompensation: z
    .string()
    .trim()
    .max(100, { error: "Budget or compensation must be 100 characters or fewer." })
    .optional(),
  message: z
    .string({ error: "Enter a short message." })
    .trim()
    .min(15, { error: "Share at least 15 characters about the role or project." })
    .max(2000, { error: "Message must be 2,000 characters or fewer." }),
  // Honeypot stays empty for humans; server handles bots silently
  website: z.string().max(200).optional(),
});

export type ContactSchemaInput = z.input<typeof contactSchema>;
export type ContactSchemaOutput = z.output<typeof contactSchema>;
