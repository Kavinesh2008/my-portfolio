import { createPageMetadata } from "@/lib/metadata";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillsDashboard } from "@/components/skills/SkillsDashboard";

export const metadata = createPageMetadata({
  title: "Technical Skills",
  description:
    "Interactive technical skills dashboard covering programming languages, web development, databases, developer tools, CS fundamentals, and active learning.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Technical Capabilities"
        title="Skills & CS Foundations"
        description="Languages, web technologies, databases, AI/ML tools, and core Computer Science concepts."
      />
      <SkillsDashboard />
    </div>
  );
}
