"use client";

import { useState, useTransition } from "react";

import { BrowserFrame } from "@/features/projects/components/server/BrowserFrame";
import { cn } from "@/lib/utils";

const ROLES = {
  member: {
    label: "Member",
    scope: "Own bookings, plan and invoices",
    stripe: "Subscription · Active",
  },
  trainer: {
    label: "Trainer",
    scope: "Submit classes for admin approval",
    stripe: "Payouts · Not applicable",
  },
  admin: {
    label: "Admin",
    scope: "Approve classes, audit all payments",
    stripe: "Revenue · Full audit access",
  },
} as const;

type RoleKey = keyof typeof ROLES;
const ROLE_KEYS = Object.keys(ROLES) as RoleKey[];

export function FlexuraPreview() {
  const [role, setRole] = useState<RoleKey>("member");
  const [isPending, startTransition] = useTransition();
  const current = ROLES[role];

  return (
    <BrowserFrame address="flexura.app/dashboard" label="Flexura role-based dashboard preview">
      <div role="tablist" aria-label="Dashboard role" className="grid grid-cols-3 gap-2">
        {ROLE_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`flexura-tab-${key}`}
            aria-selected={role === key}
            aria-controls="flexura-panel"
            onClick={() => startTransition(() => setRole(key))}
            className={cn(
              "min-h-11 rounded-full border border-border-strong px-2 font-mono text-xs outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
              role === key ? "bg-accent text-accent-foreground" : "bg-surface text-foreground",
            )}
          >
            {ROLES[key].label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="flexura-panel"
        aria-labelledby={`flexura-tab-${role}`}
        aria-live="polite"
        className={cn(
          "flex min-h-28 flex-col gap-2 rounded-lg border border-border p-3 transition-opacity",
          isPending && "opacity-70",
        )}
      >
        <p className="font-mono text-xs text-muted-foreground uppercase">Role-scoped access</p>
        <p className="text-sm text-pretty text-foreground">{current.scope}</p>
        <p className="font-mono text-xs text-foreground">{current.stripe}</p>
      </div>
      <p className="mt-auto inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-foreground">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
        <span className="min-w-0 truncate">Soft-Block · Audit trail kept</span>
      </p>
    </BrowserFrame>
  );
}
