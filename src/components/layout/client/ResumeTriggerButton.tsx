"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";

type ResumeTriggerButtonProps = {
  label?: string;
  className?: string;
};

export function ResumeTriggerButton({
  label = "View Resume",
  className,
}: ResumeTriggerButtonProps) {
  const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Resume request")}`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong bg-transparent px-5 text-sm font-medium text-foreground hover:bg-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
            className,
          )}
        >
          {label}
        </button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="gap-5 p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Resume</DialogTitle>
          <DialogDescription>
            The inline resume preview is being prepared. Request the latest PDF by email and
            you will get a reply within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col gap-3 sm:flex-col">
          <a
            href={mailto}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong bg-accent px-5 text-sm font-medium text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Request resume by email
          </a>
          <DialogClose asChild>
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong px-5 text-sm font-medium text-foreground hover:bg-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Close
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
