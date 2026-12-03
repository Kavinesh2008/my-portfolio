"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export function ProjectsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        project.name.toLowerCase().includes(normalized) ||
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.technologies.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [selectedCategory, query]);

  const flagshipProjects = filtered.filter((p) => p.prominence === "flagship");
  const standardProjects = filtered.filter((p) => p.prominence === "standard");

  return (
    <div className="mt-10 space-y-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white/80 p-4 dark:border-slate-800/90 dark:bg-[#0b1121]/80">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by name, domain, or stack (e.g., Python, XGBoost, Java)..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pr-10 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear project search"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No projects matched your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <>
          {flagshipProjects.length > 0 ? (
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-mono text-sm font-semibold tracking-[0.16em] text-blue-600 uppercase dark:text-blue-400">
                  Flagship Systems ({flagshipProjects.length})
                </h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {flagshipProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    featuredLayout
                  />
                ))}
              </div>
            </section>
          ) : null}

          {standardProjects.length > 0 ? (
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                  Additional Projects ({standardProjects.length})
                </h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {standardProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
