import { ArrowUpRight, Code2, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { createPageMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Connect with Kavinesh M. via email (kavineshm2008@gmail.com), LinkedIn, GitHub, LeetCode, CodeChef, or SkillRack.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="Let's Connect"
        title="Contact & Developer Profiles"
        description={profile.contact.message}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <SpotlightCard className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase text-slate-500">Direct Email</p>
                <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {profile.contact.email}
                </h2>
                <p className="mt-1 text-base text-slate-600 dark:text-slate-400">
                  Internships, collaborations, and interviews.
                </p>
              </div>
              <Mail className="h-5 w-5 text-violet-500" aria-hidden="true" />
            </div>
            <a
              href={`mailto:${profile.contact.email}`}
              className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Send Direct Email
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase text-slate-500">LinkedIn</p>
                <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {profile.name}
                </h2>
                <p className="mt-1 text-base text-slate-600 dark:text-slate-400">
                  Professional profile &amp; direct messaging.
                </p>
              </div>
              <LinkedInIcon className="h-5 w-5 text-blue-500" />
            </div>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase text-slate-500">GitHub</p>
                <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  @{profile.handle}
                </h2>
                <p className="mt-1 text-base text-slate-600 dark:text-slate-400">
                  Repositories, code experiments, and projects.
                </p>
              </div>
              <GitHubIcon className="h-5 w-5 text-slate-500" />
            </div>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Open GitHub Profile
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-slate-500">
                Competitive Coding Profiles
              </p>
              <Code2 className="h-4 w-4 text-blue-500" aria-hidden="true" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                LeetCode <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.social.codechef}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                CodeChef <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.social.skillrack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                SkillRack <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
