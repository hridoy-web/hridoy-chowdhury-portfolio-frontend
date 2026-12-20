"use client";

import { ArrowUpRight, Download, FileText, Mail, X } from "lucide-react";
import Link from "next/link";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { CopyEmailButton } from "@/features/contact/components/client/CopyEmailButton";

type ResumePreviewModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resumeAvailable: boolean;
};

const FOCUS_RING =
  "outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

export function ResumePreviewModal({
  open,
  onOpenChange,
  resumeAvailable,
}: ResumePreviewModalProps) {
  const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Resume PDF Request — Hridoy Chowdhury")}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[90dvh] w-full max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-2xl border border-border-strong bg-popover p-0 text-popover-foreground sm:max-w-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <DialogHeader className="min-w-0 gap-1">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Curriculum Vitae · PDF
            </p>
            <DialogTitle className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {`${SITE_CONFIG.name} — Resume`}
            </DialogTitle>
            <DialogDescription className="text-sm text-pretty text-muted-foreground">
              {resumeAvailable
                ? "Inline preview of the latest resume PDF with direct download."
                : "Latest resume PDF is being finalized before upload to public/resume/."}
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

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {resumeAvailable ? (
            <div className="flex flex-col gap-4">
              <div className="h-[58dvh] min-h-80 w-full overflow-hidden rounded-xl border border-border-strong bg-background">
                <iframe
                  src={`${SITE_CONFIG.resumePath}#view=FitH`}
                  title={`${SITE_CONFIG.name} Resume PDF Preview`}
                  className="size-full border-0"
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={SITE_CONFIG.resumePath}
                  download="hridoy-chowdhury-resume.pdf"
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-accent px-6 text-sm font-medium text-accent-foreground sm:w-auto ${FOCUS_RING}`}
                >
                  <Download aria-hidden="true" className="size-4 shrink-0" />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-sm font-medium text-foreground hover:bg-muted sm:w-auto ${FOCUS_RING}`}
                >
                  <span>Open in New Tab</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4 rounded-xl border border-border-strong bg-surface p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background text-foreground">
                    <FileText aria-hidden="true" className="size-5 shrink-0" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                      PDF Pending Upload
                    </p>
                    <p className="text-base font-semibold text-foreground">
                      The downloadable PDF is not yet placed in public/resume/.
                    </p>
                    <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                      Request a current copy directly by email or through the contact form and I
                      will send it within 24 hours with relevant case study links.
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

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={mailto}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-accent px-6 text-sm font-medium text-accent-foreground sm:w-auto ${FOCUS_RING}`}
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  <span>Request Resume by Email</span>
                </a>
                <Link
                  href={ROUTES.contact}
                  onClick={() => onOpenChange(false)}
                  className={`inline-flex min-h-11 w-full items-center justify-center rounded-full border border-border-strong bg-surface px-5 text-sm font-medium text-foreground hover:bg-muted sm:w-auto ${FOCUS_RING}`}
                >
                  Open Contact Form
                </Link>
                <CopyEmailButton className="w-full sm:w-auto" />
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
