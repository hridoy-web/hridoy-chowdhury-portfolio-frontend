"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { ResumeTriggerButton } from "@/components/layout/client/ResumeTriggerButton";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { PRIMARY_NAV } from "@/constants/navigation";
import { SITE_CONFIG } from "@/constants/site";

const focusRing =
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Copy failed. Please copy the address manually.");
    }
  }

  return (
    <div className="flex items-center gap-2 md:hidden">
      <Link
        href={ROUTES.contact}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-accent px-4 text-sm font-medium text-accent-foreground ${focusRing}`}
      >
        Contact
      </Link>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border-strong px-3 text-sm font-medium text-foreground ${focusRing}`}
          >
            <Menu aria-hidden="true" className="size-5" />
            <span>Menu</span>
          </button>
        </DialogTrigger>
        <DialogContent
          showCloseButton={false}
          className="top-0 right-0 left-auto flex h-dvh max-w-sm translate-x-0 translate-y-0 flex-col gap-0 rounded-none p-0 data-open:slide-in-from-right-full data-open:zoom-in-100 data-closed:slide-out-to-right-full data-closed:zoom-out-100 sm:max-w-sm"
        >
          <div className="flex min-h-16 items-center justify-between border-b border-border px-4">
            <DialogTitle className="font-mono text-sm tracking-widest uppercase">
              Navigation
            </DialogTitle>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="Close menu"
                className={`inline-flex size-11 items-center justify-center rounded-full border border-border-strong ${focusRing}`}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </DialogClose>
          </div>
          <DialogDescription className="sr-only">
            Site navigation, resume and contact actions.
          </DialogDescription>
          <nav aria-label="Mobile Navigation" className="flex flex-1 flex-col overflow-y-auto px-4">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center border-b border-border font-display text-xl font-semibold text-foreground ${focusRing}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="grid gap-3 border-t border-border p-4">
            <ResumeTriggerButton className="min-h-12 w-full" />
            <button
              type="button"
              onClick={copyEmail}
              className={`inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border-strong px-5 text-sm font-medium text-foreground hover:bg-surface ${focusRing}`}
            >
              Copy Email
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
