import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { ProjectVisual } from "@/components/projects/ProjectIllustration";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featuredLayout?: boolean;
}

export function ProjectCard({
  project,
  featuredLayout = false,
}: ProjectCardProps) {
  const isFlagship = project.prominence === "flagship";

  return (
    <SpotlightCard
      className={cn(
        "flex h-full flex-col p-5 sm:p-6",
        isFlagship && "border-blue-500/20 dark:border-blue-500/25",
        featuredLayout && isFlagship && "md:col-span-1"
      )}
    >
      <ProjectVisual project={project} compact={!isFlagship} />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isFlagship ? "accent" : "default"}>
            {isFlagship ? "Flagship" : project.primaryCategory}
          </Badge>
          <span className="font-mono text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
            {project.statusLabel}
          </span>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="group/title mt-3.5 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover/title:text-blue-600 sm:text-[1.35rem] dark:text-slate-50 dark:group-hover/title:text-blue-400">
            {project.name}
          </h3>
          <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
            {project.title}
          </p>
        </Link>

        <p className="mt-2.5 line-clamp-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 sm:text-base dark:text-blue-400 dark:hover:text-blue-300"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 sm:text-sm dark:border-slate-800 dark:text-slate-300"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 sm:text-sm dark:border-slate-800 dark:text-slate-300"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
