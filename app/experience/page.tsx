import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { education, experiences } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Freelance software development experience and open-source engineering history across Wikimedia Commons Android and Expensify.",
  alternates: {
    canonical: "/experience",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <section className="pt-14 pb-20 sm:pt-18 sm:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            index="Experience"
            eyebrow="Work & Contributions"
            title="Professional timeline"
            description="Freelance mobile and backend engineering alongside sustained open-source collaboration on production Android and React Native repositories."
            action={{
              label: "GitHub profile",
              href: siteConfig.social.github,
              external: true,
            }}
          />

          <div className="mt-4">
            <ExperienceTimeline items={experiences} />
          </div>

          {/* Highlighted open-source callout */}
          <div className="mt-14 grid gap-6 border border-border bg-surface/70 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                Open-Source Highlight
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-foreground">
                Wikimedia Commons Android
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                Consistent contribution history covering 50+ merged pull requests
                in my contribution record—spanning Android SDK and build system
                upgrades, UI/platform compatibility changes, and review
                collaboration with maintainers worldwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/open-source"
                className="group inline-flex h-10 items-center gap-1.5 bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent"
              >
                Explore Open Source
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="https://github.com/commons-app/apps-android-commons/pulls?q=is%3Apr+author%3Arohit9625+is%3Amerged"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1 border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                GitHub PRs
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="mt-16">
            <SectionHeading
              index="Education"
              eyebrow="Academic Background"
              title="Education"
            />
            <div className="divide-y divide-border border-b border-border">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="grid gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-subtle tabular-nums">
                      Graduated {edu.year}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-foreground/85">
                      {edu.institution}
                    </p>
                    <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ClosingCtaSection />
    </>
  );
}
