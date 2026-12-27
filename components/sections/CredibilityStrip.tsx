import { siteConfig } from "@/data/site";
import { Container } from "@/components/Container";

export function CredibilityStrip() {
  return (
    <section
      aria-label="Engineering summary"
      className="border-y border-border bg-surface/60"
    >
      <Container>
        <dl className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteConfig.credibilityStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`py-5 sm:py-6 ${
                idx === 0
                  ? "lg:pr-6"
                  : idx === siteConfig.credibilityStrip.length - 1
                    ? "lg:pl-6"
                    : "lg:px-6"
              } ${
                idx >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:pl-6 lg:pl-6" : ""}`}
            >
              <dt className="text-sm font-medium tracking-[-0.01em] text-foreground tabular-nums">
                {item.label}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
