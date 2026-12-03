"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { HeroVisual } from "@/components/home/HeroVisual";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-indigo-500/12 to-violet-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-w-0 lg:col-span-7"
          >
            {profile.availability.show ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 sm:text-sm dark:border-emerald-400/25 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {profile.availability.primaryLabel}
              </div>
            ) : null}

            <p className="mt-5 font-mono text-base font-medium text-slate-600 sm:text-lg dark:text-slate-300">
              {profile.greeting}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08] dark:text-white">
              Building Ideas Into{" "}
              <span className="text-gradient">Impactful Software.</span>
            </h1>

            <p className="mt-4 font-mono text-sm font-semibold text-blue-600 sm:text-base dark:text-blue-400">
              {profile.headline}
            </p>

            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">
              {profile.heroIntroduction}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:text-base"
              >
                Explore My Projects
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>

              {profile.resume.pdfPath ? (
                <a
                  href={profile.resume.pdfPath}
                  download={profile.resume.downloadFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-slate-50 sm:text-base dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-blue-400/40 dark:hover:bg-slate-800"
                >
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-slate-50 sm:text-base dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-blue-400/40 dark:hover:bg-slate-800"
                >
                  <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                  Download Resume
                </Link>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-transparent px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-100 sm:text-base dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                Let&apos;s Connect
              </Link>
            </div>

            {/* Verified Social & Coding Links */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm font-medium text-slate-600 sm:text-base dark:text-slate-400">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                LeetCode
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={profile.social.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                CodeChef
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={profile.social.skillrack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                SkillRack
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <div className="min-w-0 lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
