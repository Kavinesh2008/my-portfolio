"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Braces, Cpu, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type TabId = "identity" | "cp" | "stack";

const tabs: { id: TabId; label: string; icon: typeof Terminal }[] = [
  { id: "identity", label: "profile.ts", icon: Braces },
  { id: "cp", label: "cp_stats.log", icon: Terminal },
  { id: "stack", label: "learning.json", icon: Cpu },
];

export function HeroVisual() {
  const [activeTab, setActiveTab] = useState<TabId>("identity");

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      className="relative w-full min-w-0 max-w-full"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-indigo-500/12 to-violet-500/20 blur-xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl dark:border-slate-800 dark:bg-[#0b1121]/95">
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-slate-800/90 dark:bg-[#080d1a]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 dark:bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 dark:bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80 dark:bg-slate-700" />
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            kavinesh-dev · workspace
          </span>
          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
            CSE &apos;29
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Developer profile inspector"
          className="flex overflow-x-auto border-b border-slate-200/80 bg-slate-50/50 px-2 pt-2 dark:border-slate-800/80 dark:bg-[#090f1e]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-1.5 rounded-t-lg px-3 py-2.5 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 sm:text-[13px]",
                  selected
                    ? "bg-white text-slate-900 dark:bg-[#0b1121] dark:text-slate-100"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                )}
              >
                <Icon className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                {tab.label}
                {selected ? (
                  <motion.span
                    layoutId="hero-workspace-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-blue-500"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="min-h-[265px] p-5 font-mono text-xs leading-6 sm:p-6 sm:text-sm sm:leading-7">
          {activeTab === "identity" ? (
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300">
              <code>
                <span className="text-violet-600 dark:text-violet-400">const</span>{" "}
                <span className="text-blue-600 dark:text-blue-400">engineer</span>{" "}
                = {"{\n"}
                {"  "}name:{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;{profile.name}&quot;
                </span>
                ,{"\n"}
                {"  "}degree:{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;B.E. CSE&quot;
                </span>
                ,{"\n"}
                {"  "}college:{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;Sri Eshwar College&quot;
                </span>
                ,{"\n"}
                {"  "}period:{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;{profile.academicPeriod}&quot;
                </span>
                ,{"\n"}
                {"  "}cgpa:{" "}
                <span className="text-amber-600 dark:text-amber-300">
                  {profile.cgpa}
                </span>
                ,{"\n"}
                {"  "}focus: [
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;Full-Stack&quot;
                </span>
                ,{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;AI/ML&quot;
                </span>
                ,{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  &quot;DSA&quot;
                </span>
                ]{"\n"}
                {"};"}
              </code>
            </pre>
          ) : null}

          {activeTab === "cp" ? (
            <div className="space-y-4 text-slate-700 dark:text-slate-300">
              <div className="text-slate-500 dark:text-slate-400">
                $ problem-solving --verified
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-xs text-slate-500">SkillRack</div>
                  <div className="mt-1 text-xl font-bold text-blue-600 dark:text-blue-400">
                    1750+
                  </div>
                  <div className="text-xs text-slate-500">Solved</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-xs text-slate-500">LeetCode</div>
                  <div className="mt-1 text-xl font-bold text-violet-600 dark:text-violet-400">
                    350+
                  </div>
                  <div className="text-xs text-slate-500">Solved</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="text-xs text-slate-500">CodeChef</div>
                  <div className="mt-1 text-xl font-bold text-indigo-600 dark:text-indigo-400">
                    350+
                  </div>
                  <div className="text-xs text-slate-500">Solved</div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                Arrays · Strings · Trees · Graphs · DP · SQL · OOP
              </div>
            </div>
          ) : null}

          {activeTab === "stack" ? (
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-slate-700 dark:text-slate-300">
              <code>
                {"{\n"}
                {"  "}&quot;languages&quot;: [&quot;C&quot;, &quot;C++&quot;, &quot;Java&quot;, &quot;Python&quot;, &quot;SQL&quot;],{"\n"}
                {"  "}&quot;frontend&quot;: [&quot;HTML&quot;, &quot;CSS&quot;, &quot;JS&quot;, &quot;React&quot;],{"\n"}
                {"  "}&quot;tools&quot;: [&quot;MongoDB&quot;, &quot;Power BI&quot;, &quot;Git&quot;],{"\n"}
                {"  "}&quot;focus&quot;: [&quot;DSA&quot;, &quot;AI/ML&quot;, &quot;Full-Stack&quot;]{"\n"}
                {"}"}
              </code>
            </pre>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/70 px-4 py-3 font-mono text-xs text-slate-500 dark:border-slate-800/80 dark:bg-[#080d1a] dark:text-slate-400">
          <span>NPTEL Python 92% · Top 5%</span>
          <span>IIT Ropar Intern &apos;26</span>
        </div>
      </div>
    </motion.div>
  );
}
