import type { Metadata } from "next";
import { headers } from "next/headers";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { detectCurrencyFromHeaders } from "@/lib/locale";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rohit Verma regarding mobile application development, backend engineering, agency collaboration, or software engineering roles.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const requestHeaders = await headers();
  const detected = detectCurrencyFromHeaders(requestHeaders);

  return (
    <section className="pt-14 pb-24 sm:pt-18 sm:pb-28">
      <Container>
        <SectionHeading
          as="h1"
          index="Contact"
          eyebrow="Start a Conversation"
          title="Let's talk about your product"
          description="Open to collaborating with product teams, startups, and software development agencies on mobile applications, backend APIs, and production maintenance."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 id="contact-form-heading" className="sr-only">
              Project inquiry form
            </h2>
            <ContactForm
              initialCurrency={detected?.currency ?? "USD"}
              hasAuthoritativeGeo={detected?.source === "geo"}
            />
          </div>

          <aside className="space-y-8 border-t border-foreground/20 pt-5 lg:col-span-5 lg:pl-4">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                Direct Channels
              </h2>
              <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                <div className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    Email
                  </dt>
                  <dd className="mt-1.5">
                    {siteConfig.hasConfiguredPublicEmail ? (
                      <a
                        href={`mailto:${siteConfig.emailDisplay}`}
                        className="font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {siteConfig.emailDisplay}
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-foreground">
                        {siteConfig.emailDisplay}
                      </span>
                    )}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    LinkedIn
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                    >
                      linkedin.com/in/rohit0111
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                    GitHub
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                    >
                      github.com/rohit9625
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
                Best Fit Inquiries
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>Native Android feature development or modernization</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>React Native apps, debugging, and store releases</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>Node.js / TypeScript APIs and PostgreSQL backends</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>Agency engineering partnerships and full-time roles</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
