"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, FileBadge2, FileText, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { achievements } from "@/data/achievements";
import type { Achievement } from "@/types/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Internship",
  "Hackathon",
  "Certification",
  "Cloud",
] as const;

export function AchievementsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [activeAchievement, setActiveAchievement] =
    useState<Achievement | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveAchievement(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = achievements.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <div className="mt-10 space-y-10">
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter achievements by category"
        className="flex flex-wrap gap-2.5"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-blue-500 bg-blue-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Timeline List */}
      <div className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
        {filtered.map((item) => (
          <div key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-500 bg-white dark:bg-[#060913]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            </span>

            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge
                      variant={
                        item.category === "Hackathon"
                          ? "accent"
                          : item.category === "Internship"
                            ? "subtle"
                            : "default"
                      }
                    >
                      {item.category}
                    </Badge>
                    {item.badge ? (
                      <Badge variant="amber">{item.badge}</Badge>
                    ) : null}
                    <span className="font-mono text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.year}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 flex items-center gap-2 text-base font-medium text-blue-600 dark:text-blue-400">
                    <Award className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {item.certificateImage ? (
                    <button
                      type="button"
                      onClick={() => setActiveAchievement(item)}
                      aria-label={`Preview ${item.title} certificate`}
                      className="group/thumb relative h-24 w-36 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 transition-all hover:border-blue-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <Image
                        src={item.certificateImage}
                        alt={`${item.title} thumbnail`}
                        fill
                        className="object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
                        sizes="144px"
                      />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setActiveAchievement(item)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <FileBadge2 className="h-4 w-4" aria-hidden="true" />
                    View
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {activeAchievement ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveAchievement(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1121]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6 dark:border-slate-800">
                <div>
                  <p className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
                    {activeAchievement.issuer} · {activeAchievement.year}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 text-xl font-bold text-slate-900 dark:text-white"
                  >
                    {activeAchievement.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveAchievement(null)}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 dark:border-slate-800 dark:hover:text-white"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {activeAchievement.certificateImage ? (
                  <div className="relative h-80 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-[26rem] dark:border-slate-800 dark:bg-slate-950">
                    <Image
                      src={activeAchievement.certificateImage}
                      alt={`${activeAchievement.title} certificate`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 768px"
                    />
                  </div>
                ) : null}

                <ul className="space-y-2 text-base text-slate-600 dark:text-slate-300">
                  {activeAchievement.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4">
                  {activeAchievement.certificatePdf ? (
                    <a
                      href={activeAchievement.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <FileText className="h-4 w-4 text-blue-500" aria-hidden="true" />
                      Open Offer PDF
                    </a>
                  ) : null}

                  {activeAchievement.credentialUrl ? (
                    <a
                      href={activeAchievement.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Verify Credential
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
