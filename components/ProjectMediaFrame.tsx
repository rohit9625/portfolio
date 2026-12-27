import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectMediaFrameProps {
  src: string;
  alt: string;
  hasAsset: boolean;
  index?: string;
  label: string;
  hint: string;
  stack?: string[];
  aspect?: "landscape" | "portrait" | "wide";
  priority?: boolean;
  className?: string;
}

export function ProjectMediaFrame({
  src,
  alt,
  hasAsset,
  index,
  label,
  hint,
  stack = [],
  aspect = "landscape",
  priority = false,
  className,
}: ProjectMediaFrameProps) {
  const aspectClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[16/9]"
        : "aspect-[16/10]";

  if (hasAsset) {
    return (
      <div
        className={cn(
          "relative overflow-hidden border border-border bg-surface",
          aspectClass,
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — screenshot asset slot at ${src}`}
      className={cn(
        "editorial-grid-bg relative flex flex-col justify-between border border-border bg-surface p-5 sm:p-6",
        aspectClass,
        className
      )}
    >
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-foreground/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-foreground/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-foreground/30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b border-foreground/30"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
          {index ? `FIG ${index} · ` : ""}SCREENSHOT PLACEHOLDER
        </span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 translate-y-1 rounded-full bg-accent/80"
        />
      </div>

      <div className="my-auto py-4">
        <p className="text-lg font-medium tracking-[-0.02em] text-foreground sm:text-xl">
          {label}
        </p>
        <p className="mt-1.5 max-w-[38ch] text-sm text-muted">{hint}</p>
        <p className="mt-3 inline-block border border-border-strong bg-background px-2.5 py-1 font-mono text-[11px] text-subtle">
          public{src}
        </p>
      </div>

      {stack.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 font-mono text-[11px] text-subtle">
          {stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      )}
    </div>
  );
}
