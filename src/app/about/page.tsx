import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Code2,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";
import { educationTimeline } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Educational timeline (Sri Eshwar College of Engineering, Higher Secondary, SSLC), Computer Science journey, AI/ML curiosity, and collaboration interests of Kavinesh M.",
  path: "/about",
});

const areasOfInterest = [
  {
    icon: Layers,
    title: "Full-Stack Development",
    description:
      "Clean frontend interfaces connected to structured APIs and databases.",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence & ML",
    description:
      "Applied ML workflows from rule-based prototypes to XGBoost models.",
  },
  {
    icon: Code2,
    title: "Data Structures & Algorithms",
    description:
      "2,450+ problems solved across SkillRack, LeetCode, and CodeChef.",
  },
  {
    icon: Compass,
    title: "Product Engineering",
    description:
      "Starting from real problems, building working prototypes, and iterating cleanly.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        eyebrow="About Me"
        title="Computer Science & Practical Engineering"
        description="Strong academic fundamentals, consistent problem solving, and hands-on software & AI/ML projects."
      />

      {/* Narrative & Profile Snapshot */}
      <Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <SpotlightCard className="min-w-0 p-6 sm:p-8 lg:col-span-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              My Journey
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {profile.aboutIntroduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                Alongside coursework, I practice DSA across LeetCode,
                SkillRack, and CodeChef, and build prototypes ranging from Python
                inventory tools to browser extensions and ML dashboards.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-4">
            <div>
              <Badge variant="accent">Profile Snapshot</Badge>
              <dl className="mt-5 space-y-4 text-base">
                <div>
                  <dt className="font-mono text-xs uppercase text-slate-500">
                    Name
                  </dt>
                  <dd className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                    {profile.name}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase text-slate-500">
                    Degree
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {profile.degree}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase text-slate-500">
                    College
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {profile.college}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <dt className="font-mono text-xs uppercase text-slate-500">
                      Period
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
                      {profile.academicPeriod}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-slate-500">
                      CGPA
                    </dt>
                    <dd className="mt-0.5 font-mono text-xl font-bold text-blue-600 dark:text-blue-400">
                      {profile.cgpa}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
              {profile.resume.pdfPath ? (
                <a
                  href={profile.resume.pdfPath}
                  download={profile.resume.downloadFileName}
                  className="inline-flex items-center gap-2 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 text-base font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                  Access Resume
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </SpotlightCard>
        </div>
      </Reveal>

      {/* Education Timeline */}
      <Reveal>
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Education Timeline
          </h2>
          <div className="relative mt-6 space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
            {educationTimeline.map((edu) => (
              <div key={edu.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-500 bg-white dark:bg-[#060913]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                </span>

                <SpotlightCard className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <GraduationCap
                          className="h-5 w-5 text-blue-500"
                          aria-hidden="true"
                        />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                          {edu.institution}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-base font-medium text-slate-700 dark:text-slate-300">
                        {edu.qualification}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">{edu.period}</Badge>
                      <Badge variant="subtle">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </Badge>
                    </div>
                  </div>

                  {edu.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-base text-slate-600 dark:text-slate-400">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </SpotlightCard>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Areas of Interest */}
      <Reveal>
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Focus Areas
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {areasOfInterest.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.title} className="p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Collaboration Interests */}
      <Reveal>
        <section className="mt-12">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-blue-500" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Open To
              </h2>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {profile.availability.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-700 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </section>
      </Reveal>
    </div>
  );
}
