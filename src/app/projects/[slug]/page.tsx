import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Target,
  UserCheck,
  Workflow,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectVisual } from "@/components/projects/ProjectIllustration";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: "Project Not Found",
      description: "The requested project could not be found.",
      path: `/projects/${slug}`,
    });
  }
  return createPageMetadata({
    title: `${project.name} — ${project.title}`,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-base font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
        Back to Projects
      </Link>

      {/* 1. Project Introduction */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant={project.prominence === "flagship" ? "accent" : "default"}>
            {project.code} · {project.primaryCategory}
          </Badge>
          <Badge variant="subtle">{project.statusLabel}</Badge>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {project.name}
        </h1>
        <p className="mt-2 text-xl font-medium text-slate-700 dark:text-slate-300">
          {project.title}
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {project.introduction}
        </p>

        {/* GitHub Repository & Live Demo Links */}
        {project.repoUrl || project.demoUrl ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-base font-medium text-white shadow-sm"
              >
                <GitHubIcon className="h-4.5 w-4.5" />
                GitHub Repository
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-base font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              >
                <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
                Live Demo
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* Preview Visual */}
      <section className="mt-8">
        <ProjectVisual project={project} className="h-72 sm:h-96" />
      </section>

      {/* 2, 3, 4: Problem Statement, Objective, Proposed Solution */}
      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <SpotlightCard className="p-6">
          <p className="font-mono text-xs font-semibold text-blue-600 uppercase dark:text-blue-400">
            Problem Statement
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {project.problemStatement}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-600 uppercase dark:text-violet-400">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            Objective
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {project.objective}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 uppercase dark:text-emerald-400">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Proposed Solution
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {project.proposedSolution}
          </p>
        </SpotlightCard>
      </section>

      {/* 5, 6, 7: Key Features, Technology Stack, Architecture/Workflow */}
      <section className="mt-8 grid gap-6 md:grid-cols-12">
        <SpotlightCard className="p-6 md:col-span-7">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {project.plannedFeatures
              ? "Implemented Capabilities"
              : "Key Features"}
          </h2>
          <ul className="mt-4 space-y-3 text-base text-slate-600 dark:text-slate-300">
            {project.implementedFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-500"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {project.plannedFeatures ? (
            <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Planned Future ML Integration
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {project.plannedFeatures.map((planned) => (
                  <li key={planned} className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-500"
                      aria-hidden="true"
                    />
                    <span>{planned}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </SpotlightCard>

        <div className="space-y-6 md:col-span-5">
          <SpotlightCard className="p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center gap-2">
              <Workflow className="h-4.5 w-4.5 text-blue-500" aria-hidden="true" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Architecture &amp; Workflow
              </h2>
            </div>
            <ol className="mt-4 space-y-3 text-base text-slate-600 dark:text-slate-300">
              {project.architectureWorkflow.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </SpotlightCard>
        </div>
      </section>

      {/* 9, 10, 11: My Contribution, Challenges & Learning, Future Improvements */}
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-blue-500" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              My Contribution
            </h2>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            {project.myContribution}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Challenges &amp; Learning
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] text-slate-600 dark:text-slate-400">
            {project.challengesAndLearning.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Future Improvements
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] text-slate-600 dark:text-slate-400">
            {project.futureImprovements.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-8 sm:flex-row dark:border-slate-800/80"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0b1121]"
          >
            <ArrowLeft
              className="h-4 w-4 text-slate-400 group-hover:text-blue-500"
              aria-hidden="true"
            />
            <div>
              <div className="font-mono text-[11px] text-slate-500">Previous</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {prevProject.name}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-right transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0b1121]"
          >
            <div>
              <div className="font-mono text-[11px] text-slate-500">Next</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {nextProject.name}
              </div>
            </div>
            <ArrowRight
              className="h-4 w-4 text-slate-400 group-hover:text-blue-500"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
