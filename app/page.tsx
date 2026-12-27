import { experiences } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { TechnologyGroups } from "@/components/TechnologyGroups";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilityStrip } from "@/components/sections/CredibilityStrip";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CredibilityStrip />
      <FeaturedProjectsSection />

      {/* Technical Expertise */}
      <section className="border-t border-border bg-surface/40 py-20 sm:py-24">
        <Container>
          <SectionHeading
            index="02"
            eyebrow="Technical Stack"
            title="Technical expertise"
            description="Technologies and engineering practices used across mobile products, backend services, and open-source maintenance."
          />
          <div className="mt-10">
            <TechnologyGroups groups={skillGroups} />
          </div>
        </Container>
      </section>

      {/* Experience Preview */}
      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading
            index="03"
            eyebrow="Background"
            title="Experience & open source"
            description="Independent client engineering alongside sustained open-source contributions in Android and React Native."
            action={{ label: "Full experience", href: "/experience" }}
          />
          <div className="mt-2">
            <ExperienceTimeline items={experiences} compact />
          </div>
        </Container>
      </section>

      <ClosingCtaSection />
    </>
  );
}
