import type { ProjectArchitectureNode } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  title: string;
  subtitle?: string;
  nodes: ProjectArchitectureNode[];
  variant?: "light" | "dark";
  className?: string;
}

export function ArchitectureDiagram({
  title,
  subtitle,
  nodes,
  variant = "light",
  className,
}: ArchitectureDiagramProps) {
  const isDark = variant === "dark";

  return (
    <figure
      className={cn(
        "border p-5 sm:p-6",
        isDark
          ? "editorial-grid-bg-dark border-dark-border bg-dark text-dark-foreground"
          : "editorial-grid-bg border-border bg-surface-elevated text-foreground",
        className
      )}
    >
      <figcaption
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-b pb-3.5",
          isDark ? "border-dark-border" : "border-border"
        )}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
          {title}
        </span>
        {subtitle && (
          <span
            className={cn(
              "font-mono text-[11px]",
              isDark ? "text-dark-muted" : "text-subtle"
            )}
          >
            {subtitle}
          </span>
        )}
      </figcaption>

      <ol className="mt-5 space-y-0">
        {nodes.map((node, idx) => {
          const isLast = idx === nodes.length - 1;
          return (
            <li key={`${node.layer}-${node.label}`} className="relative pl-6">
              {/* Vertical rail connector */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-4 bottom-0 left-[5px] w-px",
                    isDark ? "bg-dark-border" : "bg-border-strong"
                  )}
                />
              )}
              {/* Layer node dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-2.5 left-0 h-[11px] w-[11px] border",
                  idx === 0
                    ? isDark
                      ? "border-[#8BA4F5] bg-[#8BA4F5]"
                      : "border-accent bg-accent"
                    : isDark
                      ? "border-dark-border bg-dark"
                      : "border-border-strong bg-surface-elevated"
                )}
              />

              <div
                className={cn(
                  "pb-4",
                  !isLast &&
                    (isDark
                      ? "mb-4 border-b border-dark-border/80"
                      : "mb-4 border-b border-border/90")
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.1em]",
                      idx === 0
                        ? isDark
                          ? "text-[#8BA4F5]"
                          : "text-accent"
                        : isDark
                          ? "text-dark-muted"
                          : "text-subtle"
                    )}
                  >
                    {node.layer}
                  </span>
                  <span className="text-sm font-medium tracking-[-0.01em]">
                    {node.label}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed sm:text-[13px]",
                    isDark ? "text-dark-muted" : "text-muted"
                  )}
                >
                  {node.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
