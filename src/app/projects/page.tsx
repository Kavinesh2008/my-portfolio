import { createPageMetadata } from "@/lib/metadata";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Projects portfolio featuring Problemint, DarkShield, HyperDemand-AI, MCB Vision, MediValut, AI Study Coach, and Data Analytics Portfolio.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Engineering Work"
        title="Projects Gallery"
        description="Software engineering, AI/ML, browser tooling, embedded ML, and data analytics projects."
      />
      <ProjectsExplorer />
    </div>
  );
}
