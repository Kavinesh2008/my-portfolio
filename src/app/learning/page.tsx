import { BookOpen, Compass, Layers, Target } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  activeLearningTracks,
  engineeringGoals,
  learningDomains,
  learningRoadmap,
} from "@/data/learning";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title: "Learning Journey",
  description:
    "Active learning focus in Advanced Java, Data Structures & Algorithms, DBMS & SQL, AI/ML, Full-Stack Development, and React exploration.",
  path: "/learning",
});

export default function LearningPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Learning Journey"
        title="Active Tracks & Engineering Roadmap"
        description="Core technologies and CS foundations I am actively building depth in."
      />

      {/* Active Learning Tracks */}
      <Reveal>
        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Current Learning Areas
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeLearningTracks.map((track) => (
              <SpotlightCard key={track.id} className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <BookOpen
                    className="h-5 w-5 text-blue-500"
                    aria-hidden="true"
                  />
                  <Badge
                    variant={
                      track.statusLabel === "Currently Exploring"
                        ? "subtle"
                        : "accent"
                    }
                  >
                    {track.statusLabel}
                  </Badge>
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {track.title}
                </h3>
                <p className="mt-1 font-mono text-sm text-slate-500 dark:text-slate-400">
                  {track.focus}
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {track.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {track.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Organized 4 Learning Domains */}
      <Reveal>
        <section className="mt-16">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-blue-500" aria-hidden="true" />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Learning Domains
            </h2>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {learningDomains.map((domain) => (
              <SpotlightCard key={domain.category} className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {domain.category}
                </h3>
                <p className="mt-1.5 text-base text-slate-600 dark:text-slate-400">
                  {domain.note}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Technology Roadmap */}
      <Reveal>
        <section className="mt-16">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-violet-500" aria-hidden="true" />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Progression Roadmap
            </h2>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {learningRoadmap.map((stage) => (
              <SpotlightCard key={stage.phase} className="p-6">
                <Badge variant="accent">{stage.phase}</Badge>
                <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {stage.title}
                </h3>
                <p className="mt-1 font-mono text-sm text-slate-500 dark:text-slate-400">
                  {stage.focus}
                </p>
                <ul className="mt-4 space-y-2.5 text-base text-slate-600 dark:text-slate-400">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Future Goals */}
      <Reveal>
        <section className="mt-16">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Target className="h-5 w-5 text-blue-500" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Engineering Goals
              </h2>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {engineeringGoals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-base text-slate-700 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </section>
      </Reveal>
    </div>
  );
}
