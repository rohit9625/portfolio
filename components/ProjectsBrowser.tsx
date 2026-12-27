"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface ProjectWithAssetFlag extends Project {
  hasCoverAsset: boolean;
}

interface ProjectsBrowserProps {
  projects: ProjectWithAssetFlag[];
  categories: Array<"All" | ProjectCategory>;
}

export function ProjectsBrowser({
  projects,
  categories,
}: ProjectsBrowserProps) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(selected));

  return (
    <div>
      <search aria-label="Filter projects by discipline">
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4 sm:gap-5">
          {categories.map((category) => {
            const active = selected === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(category)).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(category)}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-1.5 px-1 text-sm transition-colors",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted hover:text-foreground"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    active ? "text-accent" : "text-subtle"
                  )}
                >
                  {count}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>
      </search>

      <p
        role="status"
        aria-live="polite"
        className="mt-5 font-mono text-xs text-subtle tabular-nums"
      >
        Showing {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
        {selected !== "All" ? ` in ${selected}` : ""}
      </p>

      <div className="mt-4 divide-y divide-border border-b border-border">
        {filtered.map((project, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <article
              key={project.slug}
              className="grid gap-8 py-10 md:grid-cols-12 md:items-center md:gap-10"
            >
              <div
                className={cn(
                  "md:col-span-6",
                  reverse && "md:order-2"
                )}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block focus-visible:outline-offset-4"
                >
                  {project.hasCoverAsset ? (
                    <div className="relative aspect-[16/10] overflow-hidden border border-border bg-surface">
                      <Image
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </div>
                  ) : (
                    <div className="editorial-grid-bg relative flex aspect-[16/10] flex-col justify-between border border-border bg-surface p-5 transition-colors duration-150 group-hover:border-border-strong sm:p-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                          FIG {project.index} · PLACEHOLDER
                        </span>
                        <span className="font-mono text-[11px] text-accent">
                          {project.categories.join(" / ")}
                        </span>
                      </div>
                      <div className="my-auto">
                        <p className="text-xl font-medium tracking-[-0.02em] text-foreground">
                          {project.name}
                        </p>
                        <p className="mt-1.5 text-sm text-muted">
                          {project.coverHint}
                        </p>
                        <p className="mt-3 inline-block border border-border-strong bg-background px-2 py-0.5 font-mono text-[11px] text-subtle">
                          public{project.coverImage}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-subtle">
                        {project.stack.slice(0, 4).join(" · ")}
                      </span>
                    </div>
                  )}
                </Link>
              </div>

              <div
                className={cn(
                  "md:col-span-6",
                  reverse && "md:order-1"
                )}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.1em] text-subtle">
                  <span className="text-accent tabular-nums">{project.index}</span>
                  <span>{project.categories.join(" · ")}</span>
                </div>

                <h2 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </h2>

                <p className="mt-3 text-base leading-relaxed text-muted">
                  {project.summary}
                </p>

                <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[110px_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                      Contribution
                    </dt>
                    <dd className="text-foreground/90 leading-relaxed">
                      {project.contribution}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[110px_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                      Stack
                    </dt>
                    <dd className="font-mono text-xs leading-relaxed text-subtle">
                      {project.stack.join(" · ")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    Read case study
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
                      {project.links[0].label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
