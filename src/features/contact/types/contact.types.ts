export const CONTACT_INTENTS = {
  role: "role",
  project: "project",
} as const;

export type ContactIntent = (typeof CONTACT_INTENTS)[keyof typeof CONTACT_INTENTS];

export type ContactFormValues = {
  intent: ContactIntent;
  name: string;
  email: string;
  organization?: string;
  budgetOrCompensation?: string;
  message: string;
  website?: string;
};

export type ContactFieldKey = keyof ContactFormValues;

export type ContactFieldErrors = Partial<Record<ContactFieldKey, string>>;

export type ContactSubmitResult = {
  ok: boolean;
  message: string;
  fieldErrors?: ContactFieldErrors;
  rateLimited?: boolean;
};
