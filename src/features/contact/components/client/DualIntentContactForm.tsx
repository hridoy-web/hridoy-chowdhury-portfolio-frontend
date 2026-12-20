"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE_CONFIG } from "@/constants/site";
import {
  contactSchema,
  type ContactSchemaInput,
  type ContactSchemaOutput,
} from "@/features/contact/schemas/contact.schema";
import { submitContactInquiry } from "@/features/contact/services/contact.service";
import {
  CONTACT_INTENTS,
  type ContactFieldKey,
  type ContactIntent,
} from "@/features/contact/types/contact.types";
import { cn } from "@/lib/utils";

const INTENT_CONFIG = {
  role: {
    tabLabel: "Hire for a Role",
    intro: "For engineering managers, founders and recruiters hiring full-stack or backend engineers.",
    orgLabel: "Company or Team (Optional)",
    orgPlaceholder: "e.g. Acme Engineering",
    budgetLabel: "Role & Compensation Range (Optional)",
    budgetPlaceholder: "e.g. Full-Stack TypeScript · Remote",
    messageLabel: "Role Details & Interview Process",
    messagePlaceholder:
      "Share the stack, role expectations, timezone overlap and next steps...",
    submitLabel: "Send Role Inquiry",
  },
  project: {
    tabLabel: "Start a Client Project",
    intro: "For businesses and founders scoping a custom web application, e-commerce store or API.",
    orgLabel: "Company or Brand (Optional)",
    orgPlaceholder: "e.g. KineFelen or Independent",
    budgetLabel: "Estimated Budget & Target Timeline (Optional)",
    budgetPlaceholder: "e.g. $1,500–$3,000 · 4 to 6 weeks",
    messageLabel: "Project Scope & Business Goals",
    messagePlaceholder:
      "Describe what you are building, core user flows and your ideal launch window...",
    submitLabel: "Send Project Brief",
  },
} as const;

const INTENT_KEYS: readonly ContactIntent[] = [
  CONTACT_INTENTS.role,
  CONTACT_INTENTS.project,
];

const FIELD_CLASS =
  "h-auto min-h-11 rounded-lg border-border-strong bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground outline-hidden focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 md:text-sm";

export function DualIntentContactForm() {
  const [activeIntent, setActiveIntent] = useState<ContactIntent>(CONTACT_INTENTS.role);
  const [isSwitching, startTransition] = useTransition();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    intent: ContactIntent;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactSchemaInput, unknown, ContactSchemaOutput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      intent: CONTACT_INTENTS.role,
      name: "",
      email: "",
      organization: "",
      budgetOrCompensation: "",
      message: "",
      website: "",
    },
  });

  const copy = INTENT_CONFIG[activeIntent];

  function selectIntent(nextIntent: ContactIntent) {
    setSubmitError(null);
    setValue("intent", nextIntent, { shouldValidate: false });
    startTransition(() => {
      setActiveIntent(nextIntent);
    });
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex = (index + (event.key === "ArrowRight" ? 1 : -1) + INTENT_KEYS.length) % INTENT_KEYS.length;
    const nextIntent = INTENT_KEYS[nextIndex];
    if (nextIntent) {
      selectIntent(nextIntent);
      document.getElementById(`contact-tab-${nextIntent}`)?.focus();
    }
  }

  async function onSubmit(values: ContactSchemaOutput) {
    setSubmitError(null);
    const result = await submitContactInquiry(values);

    if (result.ok) {
      setSubmittedState({ intent: values.intent, message: result.message });
      toast.success("Inquiry sent");
      return;
    }

    if (result.fieldErrors) {
      for (const [key, message] of Object.entries(result.fieldErrors)) {
        if (message) {
          setError(key as ContactFieldKey, { type: "server", message });
        }
      }
    }

    setSubmitError(result.message);
    toast.error(result.message);
  }

  function handleReset() {
    setSubmittedState(null);
    setSubmitError(null);
    reset({
      intent: activeIntent,
      name: "",
      email: "",
      organization: "",
      budgetOrCompensation: "",
      message: "",
      website: "",
    });
  }

  if (submittedState) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-slot="contact-form-success"
        className="flex min-h-96 flex-col items-start justify-center gap-5 rounded-xl border border-border-strong bg-surface p-6 md:p-8"
      >
        <span className="inline-flex size-11 items-center justify-center rounded-full border border-border-strong bg-accent text-accent-foreground">
          <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />
        </span>
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {submittedState.intent === CONTACT_INTENTS.role
              ? "200 OK · Role Inquiry Logged"
              : "200 OK · Project Brief Logged"}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Thanks for reaching out
          </h2>
          <p className="max-w-lg text-base text-pretty text-muted-foreground">
            {submittedState.message}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong bg-background px-5 text-sm font-medium text-foreground hover:bg-muted outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div
      data-slot="dual-intent-contact-form"
      className="flex min-w-0 flex-col gap-6 rounded-xl border border-border-strong bg-surface p-6 md:p-8"
    >
      <div className="flex flex-col gap-3">
        <div
          role="tablist"
          aria-label="Inquiry type"
          className="grid grid-cols-1 gap-2 rounded-xl border border-border-strong bg-background p-1.5 sm:grid-cols-2"
        >
          {INTENT_KEYS.map((intentKey, index) => {
            const isSelected = activeIntent === intentKey;
            return (
              <button
                key={intentKey}
                id={`contact-tab-${intentKey}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="contact-form-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectIntent(intentKey)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "inline-flex min-h-12 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
                  isSelected
                    ? "border border-border-strong bg-accent text-accent-foreground"
                    : "border border-transparent bg-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {INTENT_CONFIG[intentKey].tabLabel}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-pretty text-muted-foreground">{copy.intro}</p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-lg border border-destructive bg-background p-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-sm font-semibold text-foreground">Submission did not go through</p>
              <p className="text-sm text-pretty text-muted-foreground">{submitError}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSubmitError(null)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong bg-surface px-4 text-xs font-medium text-foreground hover:bg-muted outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Dismiss and Retry
            </button>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Portfolio Inquiry")}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong bg-accent px-4 text-xs font-medium text-accent-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Email Directly Instead
            </a>
          </div>
        </div>
      ) : null}

      <form
        id="contact-form-panel"
        role="tabpanel"
        aria-labelledby={`contact-tab-${activeIntent}`}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className={cn(
          "flex min-w-0 flex-col gap-5 transition-opacity",
          isSwitching && "opacity-75",
        )}
      >
        <input type="hidden" {...register("intent")} />

        {/* Hidden honeypot traps automated spam bots */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
              Your Name <span aria-hidden="true">*</span>
            </label>
            <Input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              placeholder="Jane Doe"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={FIELD_CLASS}
              {...register("name")}
            />
            {errors.name?.message ? (
              <p id="contact-name-error" role="alert" className="text-xs font-medium text-destructive">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={FIELD_CLASS}
              {...register("email")}
            />
            {errors.email?.message ? (
              <p id="contact-email-error" role="alert" className="text-xs font-medium text-destructive">
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="contact-organization" className="text-sm font-medium text-foreground">
              {copy.orgLabel}
            </label>
            <Input
              id="contact-organization"
              type="text"
              autoComplete="organization"
              placeholder={copy.orgPlaceholder}
              aria-invalid={Boolean(errors.organization)}
              aria-describedby={errors.organization ? "contact-organization-error" : undefined}
              className={FIELD_CLASS}
              {...register("organization")}
            />
            {errors.organization?.message ? (
              <p
                id="contact-organization-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.organization.message}
              </p>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="contact-budget" className="text-sm font-medium text-foreground">
              {copy.budgetLabel}
            </label>
            <Input
              id="contact-budget"
              type="text"
              placeholder={copy.budgetPlaceholder}
              aria-invalid={Boolean(errors.budgetOrCompensation)}
              aria-describedby={
                errors.budgetOrCompensation ? "contact-budget-error" : undefined
              }
              className={FIELD_CLASS}
              {...register("budgetOrCompensation")}
            />
            {errors.budgetOrCompensation?.message ? (
              <p id="contact-budget-error" role="alert" className="text-xs font-medium text-destructive">
                {errors.budgetOrCompensation.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
            {copy.messageLabel} <span aria-hidden="true">*</span>
          </label>
          <Textarea
            id="contact-message"
            rows={5}
            required
            placeholder={copy.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(FIELD_CLASS, "min-h-36 resize-y")}
            {...register("message")}
          />
          {errors.message?.message ? (
            <p id="contact-message-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground">
            Replies within 24 hours · No automated newsletters
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-accent px-6 text-sm font-medium text-accent-foreground transition-opacity disabled:pointer-events-none disabled:opacity-60 sm:w-auto outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 shrink-0 animate-spin" />
                <span>Sending Inquiry...</span>
              </>
            ) : (
              <span>{copy.submitLabel}</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
