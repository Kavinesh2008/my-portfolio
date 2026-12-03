import { HeroSection } from "@/components/home/HeroSection";
import { HomeSections } from "@/components/home/HomeSections";
import { createPageMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";

export const metadata = createPageMetadata({
  title: `${profile.name} — Software Developer & AI/ML Enthusiast`,
  description: profile.heroIntroduction,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeSections />
    </>
  );
}
