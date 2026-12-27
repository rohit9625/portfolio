import type { Metadata } from "next";
import { projectCategories, projects } from "@/data/projects";
import { hasPublicAsset } from "@/lib/assets";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected mobile applications, backend systems, and open-source engineering contributions by Rohit Verma.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const projectsWithAssets = projects.map((project) => ({
    ...project,
    hasCoverAsset: hasPublicAsset(project.coverImage),
  }));

  return (
    <>
      <section className="pt-14 pb-20 sm:pt-18 sm:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            index="Projects"
            eyebrow="Archive & Case Studies"
            title="Selected engineering work"
            description="Native Android apps, backend services, and open-source maintenance across Kotlin, Jetpack Compose, React Native, TypeScript, and PostgreSQL."
          />

          <div className="mt-8">
            <ProjectsBrowser
              projects={projectsWithAssets}
              categories={projectCategories}
            />
          </div>
        </Container>
      </section>

      <ClosingCtaSection />
    </>
  );
}
