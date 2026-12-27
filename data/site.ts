import type { SiteConfig } from "@/types/portfolio";

const rawPublicEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";

export const siteConfig: SiteConfig = {
  name: "Rohit Verma",
  wordmark: "Rohit Verma",
  roleLabel: "SOFTWARE ENGINEER · MOBILE APP DEVELOPER",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://rohitverma.dev",
  description:
    "Software engineer focused on Android, React Native, and backend development. Building mobile applications, APIs, and production systems across the full product lifecycle.",
  emailPlaceholder: "[ADD PROFESSIONAL EMAIL]",
  emailDisplay: rawPublicEmail || "[ADD PROFESSIONAL EMAIL]",
  hasConfiguredPublicEmail: Boolean(rawPublicEmail && !rawPublicEmail.includes("[ADD")),
  social: {
    github: "https://github.com/rohit9625",
    githubUsername: "rohit9625",
    linkedin: "https://www.linkedin.com/in/rohit0111/",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Open Source", href: "/open-source" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  credibilityStrip: [
    {
      label: "35+ merged PRs",
      detail: "Wikimedia Commons Android & open source",
    },
    {
      label: "2+ years",
      detail: "Freelance mobile & backend development",
    },
    {
      label: "Android & React Native",
      detail: "Native Kotlin, Compose, and cross-platform",
    },
    {
      label: "End-to-end delivery",
      detail: "Mobile UI, backend APIs, and production releases",
    },
  ],
};
