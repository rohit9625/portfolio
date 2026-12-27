import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";

export function ClosingCtaSection() {
  return (
    <section className="bg-dark text-dark-foreground">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#8BA4F5]">
              Available for collaboration
            </p>
            <h2 className="mt-4 max-w-[20ch] text-balance text-2xl leading-[1.18] font-medium tracking-[-0.025em] sm:text-4xl">
              Have a mobile product that needs building or improving?
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-dark-muted">
              I&apos;m open to collaborating with product teams, startups, and
              software development agencies on mobile applications and backend
              engineering.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center gap-2 bg-dark-foreground px-6 text-sm font-medium text-dark transition-colors hover:bg-[#8BA4F5] hover:text-dark"
            >
              Start a Conversation
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
