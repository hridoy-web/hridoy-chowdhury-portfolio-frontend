"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";

type CopyEmailButtonProps = {
  label?: string;
  copiedLabel?: string;
  variant?: "surface" | "on-accent";
  className?: string;
};

const VARIANT_CLASSES = {
  surface:
    "border-border-strong bg-transparent text-foreground hover:border-foreground/80 hover:bg-surface focus-visible:ring-foreground",
  "on-accent":
    "border-accent-foreground/45 bg-transparent text-accent-foreground hover:bg-accent-foreground/10 focus-visible:ring-accent-foreground",
} as const;

export function CopyEmailButton({
  label = "Copy Email",
  copiedLabel = "Email Copied",
  variant = "surface",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      toast.success("Email copied to clipboard");

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    } catch {
      toast.error("Copy failed. Please copy the email address manually.");
    }
  }

  return (
    <button
      type="button"
      data-slot="copy-email-button"
      onClick={handleCopy}
      aria-label={`Copy email address ${SITE_CONFIG.email} to clipboard`}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {copied ? (
        <Check aria-hidden="true" className="size-4 shrink-0" />
      ) : (
        <Copy aria-hidden="true" className="size-4 shrink-0" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
