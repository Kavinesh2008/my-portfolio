import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import { skills, skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { competitivePlatforms } from "@/data/platforms";
import { achievements } from "@/data/achievements";
import { activeLearningTracks } from "@/data/learning";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

const focusPillars = [
  {
    title: "Full-Stack",
    label: "Web & REST APIs",
    icon: Layers,
    accent: "text-blue-600 bg-blue-500/10 dark:text-blue-400",
  },
  {
    title: "AI & ML",
    label: "Applied Models",
    icon: Brain,
    accent: "text-violet-600 bg-violet-500/10 dark:text-violet-400",
  },
  {
    title: "DSA & CP",
    label: "2,450+ Solved",
    icon: Cpu,
    accent: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  },
];

const academicMeters = [
  { label: "Current CGPA", value: "9.33 / 10", pct: 93.3 },
  { label: "12th Grade", value: "96.83%", pct: 96.83 },
  { label: "10th Grade", value: "95.4%", pct: 95.4 },
];

const platformBars: Record<string, { pct: number; barClass: string }> = {
  skillrack: { pct: 100, barClass: "from-blue-500 to-indigo-500" },
  leetcode: { pct: 52, barClass: "from-violet-500 to-purple-500" },
  codechef: { pct: 52, barClass: "from-indigo-500 to-blue-500" },
};

export function HomeSections() {
  const featuredProjects = projects.filter((p) => p.featured);
  const topCertifications = achievements.slice(0, 4);
  const overviewCategories = skillCategories.filter(
    (c) => c !== "Current Learning"
  );

  return (
    <div className="space-y-24 py-20">
      {/* 1. At a Glance (Visual Bento) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            <SpotlightCard className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase sm:text-sm dark:text-blue-400">
                  01 · At a Glance
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                  Turning ideas into clean software
                </h2>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {focusPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800/80 dark:bg-slate-900/60"
                    >
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {pillar.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400 dark:hover:text-blue-300"
                >
                  About &amp; Timeline
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 sm:text-base dark:text-slate-300 dark:hover:text-blue-400"
                >
                  View Resume
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Education
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      B.E. CSE · {profile.academicPeriod}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-base font-medium text-slate-600 dark:text-slate-400">
                  {profile.college}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                {academicMeters.map((meter) => (
                  <div key={meter.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span className="text-slate-600 dark:text-slate-400">
                        {meter.label}
                      </span>
                      <span className="font-mono text-base font-bold text-blue-600 dark:text-blue-400">
                        {meter.value}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
                        style={{ width: `${meter.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </section>

      {/* 2. Featured Projects */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="02 · Featured Projects"
              title="Selected Software & AI Prototypes"
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400"
            >
              View all {projects.length} projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} featuredLayout />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. Coding Achievements */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="03 · Coding Achievements"
              title="Algorithmic Problem Solving"
            />
            <Link
              href="/problem-solving"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400"
            >
              Problem Solving Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {competitivePlatforms.map((platform) => {
              const barInfo = platformBars[platform.id] ?? {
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
                      <span className="font-mono text-sm font-semibold text-slate-500 uppercase dark:text-slate-400">
                        {platform.name}
                      </span>
                      <Code2 className="h-5 w-5 text-blue-500" aria-hidden="true" />
                    </div>
                    <div className="mt-3 font-mono text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {platform.metric}
                    </div>
                    <div className="mt-1 text-base font-medium text-slate-600 dark:text-slate-400">
                      {platform.metricLabel}
                    </div>
                    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${barInfo.barClass}`}
                        style={{ width: `${barInfo.pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    <a
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      Open {platform.name} Profile
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 4. Technical Skills Overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="04 · Technical Skills"
              title="Languages, Web & Core CS"
            />
            <Link
              href="/skills"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400"
            >
              Explore all skills
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {overviewCategories.map((category) => {
              const categorySkills = skills.filter(
                (item) => item.category === category
              );
              return (
                <SpotlightCard key={category} className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {category}
                    </h3>
                    <Layers
                      className="h-4.5 w-4.5 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={`${category}-${skill.name}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                      >
                        {skill.name}
                        {skill.status ? (
                          <span
                            title="Actively Exploring"
                            className="h-2 w-2 rounded-full bg-violet-500"
                          />
                        ) : null}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 5. Certifications & Achievements */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="05 · Certifications & Honors"
              title="Verified Credentials"
            />
            <Link
              href="/achievements"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400"
            >
              View all {achievements.length} achievements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {topCertifications.map((item) => (
              <SpotlightCard
                key={item.id}
                className="flex flex-col justify-between p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="subtle">
                    {item.badge || item.category}
                  </Badge>
                  <span className="font-mono text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {item.year}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-blue-600 sm:text-base dark:text-blue-400">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.issuer}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6. Current Learning */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="06 · Current Learning"
              title="Active Focus Tracks"
            />
            <Link
              href="/learning"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base dark:text-blue-400"
            >
              Full learning journey
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeLearningTracks.map((track) => (
              <SpotlightCard key={track.id} className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <BookOpen
                    className="h-5 w-5 text-violet-500"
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
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {track.title}
                </h3>
                <p className="mt-1.5 font-mono text-sm text-slate-500 dark:text-slate-400">
                  {track.focus}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7. Contact Call-to-Action */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 dark:border-slate-800 dark:bg-[#0b1121]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase sm:text-sm dark:text-blue-400">
                  07 · Let&apos;s Connect
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  Open to Internships &amp; Collaborations
                </h2>
              </div>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
                >
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  Let&apos;s Connect
                </Link>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500/40 sm:text-base dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  {profile.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
