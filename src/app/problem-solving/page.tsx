import { ArrowUpRight, CheckCircle2, Code2, Terminal } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  allPracticedTopics,
  competitivePlatforms,
  dsaTopicGroups,
} from "@/data/platforms";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title: "Problem Solving & Competitive Programming",
  description:
    "Competitive programming dashboard featuring SkillRack (1750+), LeetCode (350+), CodeChef (350+), verified profile links, and 14 core DSA/CS topics practiced.",
  path: "/problem-solving",
});

const platformBars: Record<string, { pct: number; barClass: string }> = {
  skillrack: { pct: 100, barClass: "from-blue-500 to-indigo-500" },
  leetcode: { pct: 52, barClass: "from-violet-500 to-purple-500" },
  codechef: { pct: 52, barClass: "from-indigo-500 to-blue-500" },
};

export default function ProblemSolvingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Competitive Programming"
        title="Problem-Solving Dashboard"
        description="Verified problem counts across coding platforms and core DSA topics."
      />

      {/* Platform Statistics Cards */}
      <Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {competitivePlatforms.map((platform) => {
            const bar = platformBars[platform.id] ?? {
              pct: 60,
              barClass: "from-blue-500 to-violet-500",
            };
            return (
              <SpotlightCard
                key={platform.id}
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-mono text-sm font-bold uppercase text-slate-900 dark:text-slate-100">
                      {platform.name}
                    </h2>
                    <Code2 className="h-5 w-5 text-blue-500" aria-hidden="true" />
                  </div>

                  <div className="mt-4 font-mono text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                    {platform.metric}
                  </div>
                  <div className="mt-1 font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
                    {platform.metricLabel}
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${bar.barClass}`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>

                  {platform.handle ? (
                    <p className="mt-3 font-mono text-sm text-slate-500 dark:text-slate-400">
                      {platform.handle}
                    </p>
                  ) : null}

                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {platform.note}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <a
                    href={platform.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Open {platform.name} Profile
                    <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </Reveal>

      {/* Topic Coverage Matrix */}
      <Reveal>
        <section className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                Topics Practiced ({allPracticedTopics.length} Core Topics)
              </h2>
            </div>
            <Badge variant="accent">C · C++ · Java · Python · SQL</Badge>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {dsaTopicGroups.map((group) => (
              <SpotlightCard key={group.group} className="p-6">
                <div className="flex items-center gap-2.5">
                  <Terminal
                    className="h-5 w-5 text-violet-500"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {group.group}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {group.topics.map((topic) => (
                    <span
                      key={topic}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-blue-500"
                        aria-hidden="true"
                      />
                      {topic}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Verified Developer Profile Links */}
      <Reveal>
        <section className="mt-12 rounded-2xl border border-slate-200/90 bg-white/80 p-6 sm:p-8 dark:border-slate-800/90 dark:bg-[#0b1121]/80">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Verified Profiles
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              GitHub (@Kavinesh2008)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              LeetCode (@Kavinesh_M)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.social.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              CodeChef (@kavinesh_m)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.social.skillrack}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              SkillRack (1750+ Solved)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
