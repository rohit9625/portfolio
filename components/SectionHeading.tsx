import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  as?: "h1" | "h2" | "h3";
  className?: string;
  inverted?: boolean;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  as: HeadingTag = "h2",
  className,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between",
        inverted ? "border-dark-border" : "border-border",
        className
      )}
    >
      <div className="max-w-2xl">
        {(index || eyebrow) && (
          <p
            className={cn(
              "mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]",
              inverted ? "text-dark-muted" : "text-subtle"
            )}
          >
            {index && (
              <span className={cn(inverted ? "text-[#8BA4F5]" : "text-accent")}>
                {index}
              </span>
            )}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <HeadingTag
          className={cn(
            "text-balance font-medium tracking-[-0.025em]",
            HeadingTag === "h1"
              ? "text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]"
              : "text-2xl leading-[1.2] sm:text-[2rem]",
            inverted ? "text-dark-foreground" : "text-foreground"
          )}
        >
          {title}
        </HeadingTag>
        {description && (
          <p
            className={cn(
              "mt-3 max-w-[60ch] text-base leading-relaxed",
              inverted ? "text-dark-muted" : "text-muted"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="shrink-0">
          {action.external ? (
            <a
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
                inverted
                  ? "text-dark-foreground hover:text-[#8BA4F5]"
                  : "text-foreground hover:text-accent"
              )}
            >
              {action.label}
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
          ) : (
            <Link
              href={action.href}
              className={cn(
                "group inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
                inverted
                  ? "text-dark-foreground hover:text-[#8BA4F5]"
                  : "text-foreground hover:text-accent"
              )}
            >
              {action.label}
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
