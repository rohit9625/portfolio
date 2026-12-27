import type { EducationItem, ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "freelance-developer",
    role: "Freelance Software Developer",
    organization: "Independent Client Work",
    type: "Freelance",
    period: "July 2025 – November 2026",
    summary:
      "End-to-end mobile and backend engineering across client engagements—building new features, integrating cloud infrastructure, resolving production issues, and supporting app store releases.",
    highlights: [
      "Mobile application development across React Native and native Android (Kotlin & Jetpack Compose).",
      "Backend API development and database integration using Node.js, Express, PostgreSQL, and MongoDB.",
      "Production debugging, bug fixing, and ongoing application maintenance.",
      "Video streaming and media delivery infrastructure using AWS S3, AWS MediaConvert, and CloudFront.",
      "CI/CD setup, deployment workflows, and App Store / Google Play Store release support.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "React Native",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS S3",
      "AWS MediaConvert",
      "CloudFront",
    ],
  },
  {
    id: "wikimedia-commons",
    role: "Open-Source Contributor & Collaborator",
    organization: "Wikimedia Commons Android",
    type: "Open Source",
    period: "January 2024 - January 2026",
    metricNote: "50+ merged pull requests highlighted in contribution history",
    summary:
      "Contributing Android engineering fixes, SDK upgrades, build improvements, and UI compatibility updates to the official Wikimedia Commons Android application.",
    highlights: [
      "Android application improvements spanning mixed Kotlin and Java modules.",
      "Build system, target/compile SDK upgrades (API 35 and API 36), and native library compatibility (16KB page sizes).",
      "UI and platform compatibility fixes including edge-to-edge layouts, gesture back navigation, and status bar rendering.",
      "Collaboration with global maintainers through code reviews, issue triage, and community discussions.",
    ],
    technologies: ["Kotlin", "Java", "Android SDK", "Gradle", "GitHub"],
    links: [
      {
        label: "commons-app/apps-android-commons",
        href: "https://github.com/commons-app/apps-android-commons",
      },
      {
        label: "View merged PRs",
        href: "https://github.com/commons-app/apps-android-commons/pulls?q=is%3Apr+author%3Arohit9625+is%3Amerged",
      },
    ],
  },
  {
    id: "expensify-contributor",
    role: "Open-Source Contributor",
    organization: "Expensify",
    type: "Open Source",
    period: "May 2025 - February 2026",
    summary:
      "Investigating bugs, drafting technical proposals, and shipping cross-platform fixes to Expensify's React Native and TypeScript application.",
    highlights: [
      "Root-cause debugging across Android, iOS, web, and desktop client flows.",
      "State-layer reliability fixes in Onyx for offline edits, split expenses, and workspace refreshes.",
      "Networking and UI timing fixes, including fetch microtask scheduling and keyboard/picker transitions.",
      "Verification across multi-platform test plans and collaborative PR reviews.",
    ],
    technologies: ["React Native", "TypeScript", "JavaScript", "Onyx", "GitHub"],
    links: [
      {
        label: "Expensify/App",
        href: "https://github.com/Expensify/App",
      },
      {
        label: "View merged PRs",
        href: "https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Arohit9625+is%3Amerged",
      },
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    year: "2025",
    details:
      "Undergraduate foundation in computer science, data structures, software engineering, and systems development.",
  },
];
