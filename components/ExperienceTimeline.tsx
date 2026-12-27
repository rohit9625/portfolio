import { ArrowUpRight } from "lucide-react";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceTimelineProps {
  items: ExperienceItem[];
  compact?: boolean;
}

export function ExperienceTimeline({
  items,
  compact = false,
}: ExperienceTimelineProps) {
  return (
    <ol className="divide-y divide-border border-b border-border">
      {items.map((item) => (
        <li
          key={item.id}
          className="grid gap-4 py-8 first:pt-7 md:grid-cols-12 md:gap-8"
        >
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-subtle tabular-nums">
              {item.period}
            </p>
            <p className="mt-1.5 text-sm font-medium text-foreground">
              {item.organization}
            </p>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
              {item.type}
            </p>
          </div>

          <div className="md:col-span-8">
            <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">
              {item.role}
            </h3>
            <p className="mt-2 max-w-[64ch] text-base leading-relaxed text-muted">
              {item.summary}
            </p>

            {item.metricNote && (
              <p className="mt-3 inline-block border-l-2 border-accent pl-3 font-mono text-xs text-foreground">
                {item.metricNote}
              </p>
            )}

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/90">
              {(compact ? item.highlights.slice(0, 3) : item.highlights).map(
                (highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle"
                    />
                    <span>{highlight}</span>
                  </li>
                )
              )}
            </ul>

            {!compact && item.technologies.length > 0 && (
              <p className="mt-5 font-mono text-xs leading-relaxed text-subtle">
                {item.technologies.join(" · ")}
              </p>
            )}

            {item.links && item.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
