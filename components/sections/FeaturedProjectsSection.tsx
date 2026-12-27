import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { hasPublicAsset } from "@/lib/assets";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectMediaFrame } from "@/components/ProjectMediaFrame";
import { MotionReveal } from "@/components/MotionReveal";

export function FeaturedProjectsSection() {
  const [primary, ...secondary] = getFeaturedProjects();

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Selected Work"
          title="Featured projects"
          description="Mobile applications and supporting backend systems built with Kotlin, Jetpack Compose, TypeScript, and modern cloud infrastructure."
          action={{ label: "View all projects", href: "/projects" }}
        />

        {/* Lead editorial feature — Natively */}
        {primary && (
          <MotionReveal className="mt-10 border-b border-border pb-12 sm:pb-14">
            <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <Link
                  href={`/projects/${primary.slug}`}
                  className="block focus-visible:outline-offset-4"
                >
                  <ProjectMediaFrame
                    src={primary.coverImage}
                    alt={primary.coverAlt}
                    hasAsset={hasPublicAsset(primary.coverImage)}
                    index={primary.index}
                    label={primary.name}
                    hint={primary.coverHint}
                    stack={primary.stack}
                    aspect="landscape"
                  />
                </Link>
              </div>

              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                  <span className="text-accent">{primary.index}</span> ·{" "}
                  {primary.categories.join(" / ")}
                </p>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-foreground sm:text-3xl">
                  <Link
                    href={`/projects/${primary.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {primary.name}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {primary.summary}
                </p>

                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    Contribution
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {primary.contribution}
                  </p>
                </div>

                <p className="mt-4 font-mono text-xs leading-relaxed text-subtle">
                  {primary.stack.join(" · ")}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/projects/${primary.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    Project details
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                  {primary.links[0] && (
                    <a
                      href={primary.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      Source code
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </MotionReveal>
        )}

        {/* Secondary asymmetric editorial pair — Cross-Chat & Tic-Tac-Pro */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {secondary.map((project, idx) => (
            <MotionReveal
              key={project.slug}
              delay={idx * 0.06}
              className={idx === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <article className="flex h-full flex-col">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block focus-visible:outline-offset-4"
                >
                  <ProjectMediaFrame
                    src={project.coverImage}
                    alt={project.coverAlt}
                    hasAsset={hasPublicAsset(project.coverImage)}
                    index={project.index}
                    label={project.name}
                    hint={project.coverHint}
                    stack={project.stack}
                    aspect="landscape"
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                    <span className="text-accent">{project.index}</span> ·{" "}
                    {project.categories.join(" / ")}
                  </p>
                  <h3 className="mt-2.5 text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {project.summary}
                  </p>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-subtle">
                    {project.stack.join(" · ")}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-5 pt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      Project details
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                    {project.links[0] && (
                      <a
                        href={project.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
                      >
                        GitHub
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
