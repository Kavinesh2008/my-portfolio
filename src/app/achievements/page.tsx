import { createPageMetadata } from "@/lib/metadata";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AchievementsGallery } from "@/components/achievements/AchievementsGallery";

export const metadata = createPageMetadata({
  title: "Achievements & Certifications",
  description:
    "Verified certifications, hackathon honors, and internship credentials including NPTEL Elite + Gold (92%), Akshaya College Hackathon First Prize, and IIT Ropar NPTEL Winter Internship 2026.",
  path: "/achievements",
});

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Credentials & Honors"
        title="Achievements & Certifications"
        description="Verified coursework, hackathon wins, cloud credentials, and internship offers."
      />
      <AchievementsGallery />
    </div>
  );
}
