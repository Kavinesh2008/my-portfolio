"use client";

import { Download, Printer } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeActions() {
  return (
    <div className="flex flex-wrap items-center gap-3 no-print">
      {profile.resume.pdfPath ? (
        <a
          href={profile.resume.pdfPath}
          download={profile.resume.downloadFileName}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-95"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume PDF
        </a>
      ) : null}

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        Print / Save as PDF
      </button>

      {!profile.resume.pdfPath ? (
        <span className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
          Add public/resume.pdf &amp; set profile.resume.pdfPath = &quot;/resume.pdf&quot;
        </span>
      ) : null}
    </div>
  );
}
