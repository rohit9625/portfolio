import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/Container";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { MotionReveal } from "@/components/MotionReveal";

const heroArchitecture = [
  {
    layer: "01 / Mobile Client",
    label: "Android & React Native",
    detail: "Kotlin, Jetpack Compose, MVI/MVVM state, and cross-platform UI.",
  },
  {
    layer: "02 / Integration",
    label: "APIs, Realtime & Vision",
    detail: "REST, Ktor, Socket.IO, CameraX, ML Kit OCR, and Firebase.",
  },
  {
    layer: "03 / Backend & Jobs",
    label: "Node.js · Express · BullMQ",
    detail: "TypeScript services, Redis queues, and async media workflows.",
  },
  {
    layer: "04 / Data & Release",
    label: "Storage, AWS & Stores",
    detail: "PostgreSQL, MongoDB, S3, MediaConvert, CloudFront, Play Store.",
  },
];

export function HeroSection() {
  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-subtle">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-6 bg-accent"
              />
              {siteConfig.roleLabel}
            </p>

            <h1 className="mt-6 max-w-[16ch] text-balance text-[2.35rem] leading-[1.08] font-medium tracking-[-0.035em] text-foreground sm:text-[3.1rem] lg:text-[3.6rem]">
              I build mobile products and the systems behind them.
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.7] text-muted sm:text-[1.075rem]">
              I&apos;m Rohit, a software engineer focused on Android, React Native,
              and backend development. I work across the product lifecycle—from
              building mobile experiences and integrating APIs to solving
              production issues and shipping applications.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href="/projects"
                className="group inline-flex h-11 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-accent"
              >
                Explore Projects
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-11 items-center border border-border-strong bg-transparent px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                Get in Touch
              </Link>

              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex h-11 items-center gap-1 px-2 text-sm text-muted transition-colors hover:text-accent"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <MotionReveal className="lg:col-span-5" delay={0.08}>
            <ArchitectureDiagram
              title="System Scope"
              subtitle="Mobile → Backend"
              nodes={heroArchitecture}
              variant="light"
            />
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
