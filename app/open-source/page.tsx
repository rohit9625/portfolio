import type { Metadata } from "next";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { openSourceRepositories } from "@/data/open-source";
import { siteConfig } from "@/data/site";
import { getOpenSourceSnapshot } from "@/lib/github";
import { formatShortDate } from "@/lib/utils";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Open-source engineering contributions to Wikimedia Commons Android and Expensify by Rohit Verma (@rohit9625).",
  alternates: {
    canonical: "/open-source",
  },
};

export const revalidate = 3600;

export default async function OpenSourcePage() {
  const snapshot = await getOpenSourceSnapshot();

  const repoCounts: Record<string, number> = {
    "wikimedia-commons": snapshot.wikimediaCount,
    "expensify-app": snapshot.expensifyCount,
  };

  return (
    <>
      <section className="pt-14 pb-20 sm:pt-18 sm:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            index="Open Source"
            eyebrow="Community Engineering"
            title="Public code & merged pull requests"
            description="Sustained contributions to production open-source mobile repositories—debugging real user issues, upgrading platform SDKs, and collaborating through public code reviews."
            action={{
              label: `@${siteConfig.social.githubUsername} on GitHub`,
              href: siteConfig.social.github,
              external: true,
            }}
          />

          {/* Summary strip */}
          <dl className="mt-8 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Wikimedia Commons Android
              </dt>
              <dd className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-foreground tabular-nums">
                {snapshot.wikimediaCount} merged PRs
              </dd>
            </div>
            <div className="py-5 sm:px-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Expensify / App
              </dt>
              <dd className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-foreground tabular-nums">
                {snapshot.expensifyCount} merged PRs
              </dd>
            </div>
            <div className="py-5 sm:pl-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                GitHub Data Source
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground tabular-nums">
                {snapshot.totalMergedCount !== null
                  ? `${snapshot.totalMergedCount} total merged PRs`
                  : "Curated archive"}
                <span className="mt-0.5 block font-mono text-[11px] font-normal text-subtle">
                  {snapshot.source === "live"
                    ? "Synced via public GitHub API"
                    : "Static fallback active"}
                </span>
              </dd>
            </div>
          </dl>

          {/* Featured repositories */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            {openSourceRepositories.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col border-t border-foreground/20 pt-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
                    {repo.role}
                  </p>
                  <p className="font-mono text-xs text-subtle tabular-nums">
                    {repoCounts[repo.id]} merged PRs on GitHub
                  </p>
                </div>

                <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-foreground">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    {repo.displayName}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                  </a>
                </h2>
                <p className="mt-0.5 font-mono text-xs text-subtle">
                  {repo.name}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {repo.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/90">
                  {repo.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                    <p className="font-mono text-xs text-subtle">
                      {repo.technologies.join(" · ")}
                    </p>
                    <a
                      href={`${repo.url}/pulls?q=is%3Apr+author%3A${siteConfig.social.githubUsername}+is%3Amerged`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      All merged PRs
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Selected merged pull requests ledger */}
          <div className="mt-16">
            <SectionHeading
              index="Ledger"
              eyebrow="Merged Pull Requests"
              title="Selected contributions"
              description="Recent merged pull requests from Wikimedia Commons Android and Expensify. Links go directly to GitHub."
            />

            <ul className="divide-y divide-border border-b border-border">
              {snapshot.contributions.map((pr) => (
                <li
                  key={pr.id}
                  className="grid gap-3 py-6 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="md:col-span-3">
                    <a
                      href={pr.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-foreground transition-colors hover:text-accent"
                    >
                      {pr.repository}
                    </a>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-subtle tabular-nums">
                      <span className="inline-flex items-center gap-1 text-accent">
                        <GitMerge aria-hidden="true" className="h-3 w-3" />
                        {pr.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>#{pr.prNumber}</span>
                      {pr.mergedAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{formatShortDate(pr.mergedAt)}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="text-base font-medium leading-snug text-foreground">
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-accent"
                      >
                        {pr.title}
                      </a>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {pr.summary}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-subtle">
                      {pr.technologies.join(" · ")}
                    </p>
                  </div>

                  <div className="md:col-span-2 md:text-right">
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      View PR
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ClosingCtaSection />
    </>
  );
}
