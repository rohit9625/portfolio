import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container size="narrow">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
          404 · Not Found
        </p>
        <h1 className="mt-4 text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
          The route may have moved or does not exist. Head back to the homepage
          or browse the projects archive.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Return home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-10 items-center border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            View projects
          </Link>
        </div>
      </Container>
    </section>
  );
}
