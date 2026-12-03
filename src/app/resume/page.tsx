import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";
import { educationTimeline } from "@/data/education";
import { skillCategories, skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { competitivePlatforms } from "@/data/platforms";
import { ResumeActions } from "@/components/resume/ResumeActions";

export const metadata = createPageMetadata({
  title: "Resume",
  description:
    "Structured software engineering resume for Kavinesh M. — B.E. Computer Science and Engineering at Sri Eshwar College of Engineering.",
  path: "/resume",
});

export default function ResumePage() {
  const resumeCategories = skillCategories.filter(
    (c) => c !== "Current Learning"
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center no-print">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-blue-600 uppercase dark:text-blue-400">
            Curriculum Vitae
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Web Resume
          </h1>
        </div>
        <ResumeActions />
      </div>

      {/* Printable Resume Sheet */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0b1121]">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {profile.name}
          </h2>
          <p className="mt-1 text-base font-medium text-blue-600 dark:text-blue-400">
            {profile.headline}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
            <a
              href={`mailto:${profile.contact.email}`}
              className="hover:text-blue-600"
            >
              {profile.contact.email}
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600"
            >
              GitHub: Kavinesh2008 <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600"
            >
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600"
            >
              LeetCode: Kavinesh_M <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.social.skillrack}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600"
            >
              SkillRack <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </header>

        {/* Education */}
        <section className="mt-6">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Education
          </h3>
          <div className="mt-3 space-y-3">
            {educationTimeline.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {edu.institution}
                  </p>
                  <p className="text-base text-slate-600 dark:text-slate-400">
                    {edu.qualification}
                  </p>
                </div>
                <div className="text-right font-mono text-sm text-slate-600 dark:text-slate-400">
                  <div>{edu.period}</div>
                  <div className="font-semibold text-blue-600 dark:text-blue-400">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Technical Skills
          </h3>
          <div className="mt-3 space-y-2 text-sm">
            {resumeCategories.map((category) => {
              const names = skills
                .filter((s) => s.category === category)
                .map((s) =>
                  s.status ? `${s.name} (${s.status})` : s.name
                )
                .join(", ");
              return (
                <p key={category} className="text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {category}:
                  </span>{" "}
                  {names}
                </p>
              );
            })}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Projects
          </h3>
          <div className="mt-3 space-y-4">
            {projects.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-base font-semibold text-slate-900 hover:text-blue-600 dark:text-slate-100"
                  >
                    {project.name} — {project.title}
                  </Link>
                  <span className="font-mono text-xs text-slate-500">
                    {project.technologies.join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.tagline}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem Solving */}
        <section className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Competitive Programming
          </h3>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-700 dark:text-slate-300">
            {competitivePlatforms.map((p) => (
              <span key={p.id}>
                <strong className="text-slate-900 dark:text-slate-100">
                  {p.name}:
                </strong>{" "}
                {p.metric} {p.metricLabel}
              </span>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Achievements &amp; Certifications
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {achievements.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-4">
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">
                    {item.title}
                  </strong>{" "}
                  — {item.issuer}
                  {item.badge ? ` (${item.badge})` : ""}
                </span>
                <span className="shrink-0 font-mono text-xs text-slate-500">
                  {item.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
