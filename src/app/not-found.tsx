import Link from "next/link";
import { ArrowLeft, FolderGit2, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
        404 · Route Not Found
      </div>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-400">
        The link may be outdated or the route was moved. Head back to the home
        page or explore my projects gallery.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-95"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          View Projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Contact
        </Link>
      </div>
    </section>
  );
}
