export const SITE_CONFIG = {
  name: "Hridoy Chowdhury",
  title: "Hridoy Chowdhury | Full-Stack Next.js & TypeScript Developer",
  role: "Full-Stack TypeScript & Next.js Software Engineer",
  url: "https://hridoychowdhury.me",
  email: "chowdhuryhridoy902@gmail.com",
  resumePath: "/resume/hridoy-chowdhury-resume.pdf",
  location: {
    locality: "Chattogram",
    region: "Chittagong Division",
    country: "Bangladesh",
    countryCode: "BD",
    latitude: 22.35,
    longitude: 91.78,
    label: "22.35°N 91.78°E",
  },
  alternateNames: ["hridoy-web", "Hridoy Chowdhury Developer"],
  knowsAbout: [
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Tailwind CSS",
  ],
  socials: {
    github: "https://github.com/hridoy-web",
    linkedin: "https://www.linkedin.com/in/hridoy-chowdhury-webdev/",
    x: "https://x.com/hridoyChyWebDev",
    instagram: "https://www.instagram.com/code_with_hridoy/",
    discord: "https://discord.com/users/1470306401891909706",
    kinefelen: "https://www.kinefelen.com/",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
