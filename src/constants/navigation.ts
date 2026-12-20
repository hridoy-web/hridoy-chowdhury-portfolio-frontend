import { ANCHORS, ROUTES } from "@/constants/routes";

export const PRIMARY_NAV = [
  { label: "Projects", href: ANCHORS.projects },
  { label: "Stack", href: ANCHORS.stack },
  { label: "About", href: ANCHORS.about },
  { label: "Contact", href: ROUTES.contact },
] as const;

export type PrimaryNavItem = (typeof PRIMARY_NAV)[number];
