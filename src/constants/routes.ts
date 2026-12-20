export const ROUTES = {
  home: "/",
  contact: "/contact",
  work: (slug: string) => `/work/${slug}` as const,
} as const;

export const ANCHORS = {
  projects: "/#projects",
  stack: "/#stack",
  about: "/#about",
  mainContent: "#main-content",
} as const;
