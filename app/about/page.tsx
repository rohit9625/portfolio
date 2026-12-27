import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { education } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering focus, education, and open-source involvement of Rohit Verma.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-14 pb-20 sm:pt-18 sm:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            index="About"
            eyebrow="Background"
            title="Engineering mobile products end to end"
          />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 text-[1.06rem] leading-[1.78] text-foreground/90 lg:col-span-7">
              <p>
                I&apos;m a software engineer focused on building mobile
                applications and the backend systems that support them.
              </p>
              <p>
                My work spans native Android development, React Native, backend
                engineering, API integrations, and production deployments.
              </p>
              <p>
                I enjoy solving practical engineering problems—whether
                that&apos;s improving an existing application, integrating a
                complex service, debugging production issues, or building a
                feature from scratch.
              </p>
              <p>
                Alongside client work, I contribute to open-source projects and
                collaborate with developers through code reviews and
                community-driven development.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/projects"
                  className="group inline-flex h-11 items-center gap-2 bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-accent"
                >
                  View Projects
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/open-source"
                  className="inline-flex h-11 items-center border border-border-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                >
                  Open Source
                </Link>
              </div>
            </div>

            <aside className="space-y-8 border-t border-foreground/20 pt-5 lg:col-span-5">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                  Technical Focus
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
                  <li>Native Android with Kotlin &amp; Jetpack Compose</li>
                  <li>Cross-platform development with React Native &amp; TypeScript</li>
                  <li>Backend APIs, real-time messaging, and background queues</li>
                  <li>Media pipelines, cloud deployment, and store releases</li>
                </ul>
              </div>

              <div className="border-t border-border pt-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                  Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.degree} className="mt-3">
                    <p className="text-sm font-medium text-foreground">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-subtle tabular-nums">
                      Graduation year: {edu.year}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                  Open-Source Involvement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Active contributor to{" "}
                  <a
                    href="https://github.com/commons-app/apps-android-commons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    Wikimedia Commons Android
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://github.com/Expensify/App"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    Expensify
                  </a>
                  .
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                  Profiles
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                    >
                      GitHub ({siteConfig.social.githubUsername})
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                    >
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <ClosingCtaSection />
    </>
  );
}
