import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Native Android and cross-platform application engineering.",
    skills: [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "Android SDK",
      "React Native",
      "TypeScript",
      "JavaScript",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "APIs, real-time messaging, and background job queues.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "Redis",
      "BullMQ",
    ],
  },
  {
    id: "data-infra",
    title: "Databases & Infrastructure",
    description: "Persistence, media processing pipelines, and cloud hosting.",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "AWS S3",
      "AWS MediaConvert",
      "CloudFront",
      "Vercel",
    ],
  },
  {
    id: "practices",
    title: "Engineering Practices",
    description: "Architecture, maintenance, shipping, and collaboration.",
    skills: [
      "MVVM / MVI",
      "API integrations",
      "Performance optimization",
      "Debugging and maintenance",
      "CI/CD and deployment",
      "App Store and Play Store releases",
      "Open-source collaboration",
    ],
  },
];
