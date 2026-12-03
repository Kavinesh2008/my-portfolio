"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { skillCategories, skills } from "@/data/skills";
import type { SkillItem } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const categoryIcons: Record<SkillItem["category"], typeof Code2> = {
  "Programming Languages": Code2,
  "Frontend Development": Globe,
  Databases: Database,
  "AI/ML": Brain,
  Tools: Wrench,
  "Core Concepts": Cpu,
  "Current Learning": BookOpen,
};

export function SkillsDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillItem["category"]
  >("All");
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return skillCategories
      .filter(
        (category) =>
          selectedCategory === "All" || category === selectedCategory
      )
      .map((category) => {
        const items = skills.filter((item) => {
          if (item.category !== category) return false;
          if (!normalized) return true;
          return (
            item.name.toLowerCase().includes(normalized) ||
            item.description.toLowerCase().includes(normalized) ||
            category.toLowerCase().includes(normalized)
          );
        });
        return { category, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <div className="mt-10 space-y-8">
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
            placeholder="Filter skills (e.g., Java, React, SQL, MongoDB, DSA)..."
            aria-label="Filter technical skills"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pr-10 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear skill search"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...skillCategories] as const).map((category) => {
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

      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-800">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No skills matched &quot;{query}&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredCategories.map(({ category, items }) => {
            const Icon = categoryIcons[category];
            return (
              <section key={category}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {category}
                  </h2>
                  <span className="font-mono text-sm text-slate-500">
                    ({items.length})
                  </span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((skill) => (
                    <SpotlightCard
                      key={`${category}-${skill.name}`}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </h3>
                        {skill.status ? (
                          <Badge
                            variant={
                              skill.status === "Currently Exploring"
                                ? "subtle"
                                : "accent"
                            }
                          >
                            {skill.status}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.description}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
