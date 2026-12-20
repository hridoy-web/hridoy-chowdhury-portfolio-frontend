"use client";

import { ArrowUpRight, Download, FileText, Mail, X } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SITE_CONFIG } from "@/constants/site";
import { CopyEmailButton } from "@/features/contact/components/client/CopyEmailButton";

type ResumePreviewModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resumeAvailable: boolean;
};

const FOCUS_RING =
  "outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

const ACTION_BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-xs font-medium transition-colors sm:text-sm";

const RESUME_VIEWER_PARAMS = "#toolbar=0&navpanes=0&view=FitH";

export function ResumePreviewModal({
  open,
  onOpenChange,
  resumeAvailable,
}: ResumePreviewModalProps) {
  const [previewBlocked, setPreviewBlocked] = useState(false);
  const showEmbeddedPreview = resumeAvailable && !previewBlocked;

  const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    "Role-Tailored CV Request — Hridoy Chowdhury",
  )}&body=${encodeURIComponent(
    "Hi Hridoy,\n\nCould you share your latest role-tailored CV?\n\nRole / Company:\n",
  )}`;

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setPreviewBlocked(false);
    }
    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[92dvh] w-full max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-2xl border border-border-strong bg-popover p-0 text-popover-foreground sm:max-w-4xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <DialogHeader className="min-w-0 gap-1">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Curriculum Vitae · In-App Reader
            </p>
            <DialogTitle className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {`${SITE_CONFIG.name} — Resume`}
            </DialogTitle>
            <DialogDescription className="text-sm text-pretty text-muted-foreground">
              {showEmbeddedPreview
                ? "Read directly in-app without downloading, or open in a browser tab."
                : "Role-tailored CV copies are shared directly within 24 hours."}
            </DialogDescription>
          </DialogHeader>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close resume preview"
              className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:bg-muted ${FOCUS_RING}`}
            >
              <X aria-hidden="true" className="size-5 shrink-0" />
            </button>
          </DialogClose>
        </div>

        {showEmbeddedPreview ? (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="h-[65dvh] min-h-80 w-full overflow-hidden rounded-md border border-border-strong bg-background">
                <iframe
                  src={`${SITE_CONFIG.resumePath}${RESUME_VIEWER_PARAMS}`}
                  title="Hridoy Chowdhury Resume Preview"
                  onError={() => setPreviewBlocked(true)}
                  className="size-full border-0"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border bg-surface px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ACTION_BASE} w-full border-border-strong bg-accent text-accent-foreground hover:opacity-90 sm:w-auto ${FOCUS_RING}`}
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
                <CopyEmailButton className="w-full px-4 py-2 text-xs sm:w-auto sm:text-sm" />
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <a
                  href={SITE_CONFIG.resumePath}
                  download="hridoy-chowdhury-resume.pdf"
                  className={`${ACTION_BASE} w-full border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground sm:w-auto ${FOCUS_RING}`}
                >
                  <Download aria-hidden="true" className="size-4 shrink-0" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewBlocked(true)}
                  className={`${ACTION_BASE} w-full border-border bg-transparent text-muted-foreground hover:border-border-strong hover:bg-background hover:text-foreground sm:w-auto ${FOCUS_RING}`}
                >
                  <span>Request tailored CV</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5 sm:p-6">
            <div className="flex flex-col gap-4 rounded-xl border border-border-strong bg-surface p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background text-foreground">
                  <FileText aria-hidden="true" className="size-5 shrink-0" />
                </span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    Direct CV Delivery
                  </p>
                  <p className="text-base font-semibold text-foreground">
                    Role-tailored CV copies are shared directly within 24 hours; review
                    architecture proof below or request via email.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-mono text-xs text-muted-foreground uppercase">Role</dt>
                  <dd className="text-sm font-medium text-foreground">{SITE_CONFIG.role}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-mono text-xs text-muted-foreground uppercase">Location</dt>
                  <dd className="text-sm font-medium text-foreground">
                    {`${SITE_CONFIG.location.locality}, ${SITE_CONFIG.location.country} (Remote)`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={mailto}
                className={`${ACTION_BASE} min-h-12 w-full border-border-strong bg-accent px-6 text-sm text-accent-foreground hover:opacity-90 sm:w-auto ${FOCUS_RING}`}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                <span>Request CV via Email</span>
              </a>
              <CopyEmailButton className="w-full sm:w-auto" />
              {resumeAvailable ? (
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ACTION_BASE} w-full border-border-strong bg-surface text-foreground hover:bg-muted sm:w-auto ${FOCUS_RING}`}
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              ) : null}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
