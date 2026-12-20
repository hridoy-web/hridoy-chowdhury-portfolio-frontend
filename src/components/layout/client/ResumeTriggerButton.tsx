"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { cn } from "@/lib/utils";

const ResumePreviewModal = dynamic(
  () =>
    import("@/features/portfolio/components/client/ResumePreviewModal").then(
      (mod) => mod.ResumePreviewModal,
    ),
  { ssr: false },
);

type ResumeTriggerButtonProps = {
  label?: string;
  resumeAvailable?: boolean;
  className?: string;
};

export function ResumeTriggerButton({
  label = "View Resume",
  resumeAvailable = false,
  className,
}: ResumeTriggerButtonProps) {
  const [open, setOpen] = useState(false);
  const [hasLoadedModal, setHasLoadedModal] = useState(false);

  function handleOpen() {
    setHasLoadedModal(true);
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        data-slot="resume-trigger-button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={handleOpen}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/80 hover:bg-surface outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
          className,
        )}
      >
        {label}
      </button>

      {hasLoadedModal ? (
        <ResumePreviewModal
          open={open}
          onOpenChange={setOpen}
          resumeAvailable={resumeAvailable}
        />
      ) : null}
    </>
  );
}
