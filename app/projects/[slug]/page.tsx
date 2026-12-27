import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { hasPublicAsset } from "@/lib/assets";
import { Container } from "@/components/Container";
import { ProjectMediaFrame } from "@/components/ProjectMediaFrame";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — Rohit Verma`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <article className="pt-10 pb-20 sm:pt-14 sm:pb-24">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            All projects
          </Link>

          {/* Header */}
          <header className="mt-8 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-subtle">
              <span className="text-accent tabular-nums">{project.index}</span>
              <span>{project.categories.join(" · ")}</span>
              <span aria-hidden="true">/</span>
              <span>{project.status}</span>
            </div>

            <h1 className="mt-4 max-w-[20ch] text-balance text-3xl leading-[1.1] font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
              {project.name}
            </h1>

            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
              {project.tagline}
            </p>

            {/* Metadata strip */}
            <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                  Role
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                  Category
                </dt>
                <dd className="mt-1.5 text-sm text-foreground">
                  {project.categories.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                  Links
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </header>

          {/* Hero media */}
          <div className="mt-10">
            <ProjectMediaFrame
              src={project.coverImage}
              alt={project.coverAlt}
              hasAsset={hasPublicAsset(project.coverImage)}
              index={project.index}
              label={project.name}
              hint={project.coverHint}
              stack={project.stack}
              aspect="wide"
              priority
            />
          </div>

          {/* Case study body */}
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-12 lg:col-span-8">
              {/* 1. Overview */}
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
                >
                  01 · Project Overview
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-foreground/90">
                  {project.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* 2. Problem / Context */}
              <section
                aria-labelledby="context-heading"
                className="border-t border-border pt-10"
              >
                <h2
                  id="context-heading"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
                >
                  02 · Problem &amp; Context
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.75] text-muted">
                  {project.context.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* 3. Role */}
              <section
                aria-labelledby="role-heading"
                className="border-t border-border pt-10"
              >
                <h2
                  id="role-heading"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
                >
                  03 · My Role &amp; Contribution
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-foreground/90">
                  {project.contribution}
                </p>
              </section>

              {/* 4. Technical implementation */}
              <section
                aria-labelledby="implementation-heading"
                className="border-t border-border pt-10"
              >
                <h2
                  id="implementation-heading"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
                >
                  04 · Technical Implementation
                </h2>
                <ul className="mt-4 space-y-3 text-base leading-[1.7] text-foreground/90">
                  {project.implementation.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5. Architecture */}
              {project.architecture && project.architecture.length > 0 && (
                <section
                  aria-labelledby="architecture-heading"
                  className="border-t border-border pt-10"
                >
                  <h2
                    id="architecture-heading"
                    className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent"
                  >
                    05 · Architecture &amp; Data Flow
                  </h2>
                  <ArchitectureDiagram
                    title={`${project.name} System Flow`}
                    subtitle="Component layers"
                    nodes={project.architecture}
                    variant="light"
                  />
                </section>
              )}

              {/* 6 & 7. Challenges & Solutions */}
              <section
                aria-labelledby="challenges-heading"
                className="grid gap-8 border-t border-border pt-10 sm:grid-cols-2"
              >
                <div>
                  <h2
                    id="challenges-heading"
                    className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
                  >
                    06 · Key Challenges
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {project.challenges.map((item) => (
                      <li
                        key={item}
                        className="border-l border-border-strong pl-3.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    07 · Solutions Implemented
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/90">
                    {project.solutions.map((item) => (
                      <li
                        key={item}
                        className="border-l border-accent/60 pl-3.5"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Sticky sidebar summary */}
            <aside className="lg:col-span-4">
              <div className="space-y-8 border-t border-foreground/20 pt-5 lg:sticky lg:top-24">
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                    08 · Technology Stack
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4 text-sm text-foreground">
                    {project.stack.map((tech) => (
                      <li key={tech} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-accent"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.links.length > 0 && (
                  <div className="border-t border-border pt-5">
                    <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                      Repositories &amp; Links
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-sm">
                      {project.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
                          >
                            {link.label}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-border pt-5">
                  <p className="text-xs leading-relaxed text-subtle">
                    Screenshots are served automatically once placed under{" "}
                    <code className="font-mono text-foreground">
                      public/images/projects/
                    </code>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* 9. Screenshots gallery */}
          {project.screenshots.length > 0 && (
            <section
              aria-labelledby="gallery-heading"
              className="mt-16 border-t border-border pt-12"
            >
              <h2
                id="gallery-heading"
                className="font-mono text-xs uppercase tracking-[0.12em] text-accent"
              >
                09 · Visual Gallery
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {project.screenshots.map((shot, idx) => (
                  <figure key={shot.src}>
                    <ProjectMediaFrame
                      src={shot.src}
                      alt={shot.alt}
                      hasAsset={hasPublicAsset(shot.src)}
                      index={`${project.index}.${idx + 1}`}
                      label={project.name}
                      hint={shot.caption}
                      aspect={shot.aspect}
                    />
                    <figcaption className="mt-2.5 font-mono text-xs text-subtle">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Next project link */}
          <nav
            aria-label="Next project"
            className="mt-16 flex items-center justify-between border-t border-border pt-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Next project
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="mt-1 inline-flex items-center gap-2 text-xl font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
              >
                {nextProject.name}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <Link
              href="/projects"
              className="hidden text-sm text-muted transition-colors hover:text-foreground sm:inline-block"
            >
              Browse all
            </Link>
          </nav>
        </Container>
      </article>

      <ClosingCtaSection />
    </>
  );
}
