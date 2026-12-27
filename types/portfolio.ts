export type ProjectCategory =
  | "Android"
  | "React Native"
  | "Backend"
  | "Open Source";

export interface ProjectArchitectureNode {
  layer: string;
  label: string;
  detail: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape";
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "external";
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  role: string;
  contribution: string;
  period?: string;
  status: string;
  categories: ProjectCategory[];
  featured: boolean;
  featuredLayout?: "primary" | "split-left" | "split-right";
  stack: string[];
  coverImage: string;
  coverAlt: string;
  coverHint: string;
  coverOrientation: "landscape" | "portrait";
  overview: string[];
  context: string[];
  implementation: string[];
  architecture?: ProjectArchitectureNode[];
  challenges: string[];
  solutions: string[];
  screenshots: ProjectScreenshot[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Freelance" | "Open Source";
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  links?: {
    label: string;
    href: string;
  }[];
  metricNote?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  details: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface OpenSourceContribution {
  id: string;
  repository: string;
  repositoryUrl: string;
  prNumber: number;
  title: string;
  url: string;
  status: "Merged" | "Open";
  mergedAt: string;
  summary: string;
  technologies: string[];
}

export interface OpenSourceRepository {
  id: string;
  name: string;
  displayName: string;
  url: string;
  role: string;
  description: string;
  mergedCountFallback: number;
  technologies: string[];
  highlights: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  wordmark: string;
  roleLabel: string;
  siteUrl: string;
  description: string;
  emailPlaceholder: string;
  emailDisplay: string;
  hasConfiguredPublicEmail: boolean;
  social: {
    github: string;
    githubUsername: string;
    linkedin: string;
  };
  nav: NavItem[];
  credibilityStrip: {
    label: string;
    detail: string;
  }[];
}
