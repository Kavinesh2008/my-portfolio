import Image from "next/image";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  project: Project;
  compact?: boolean;
  className?: string;
}

export function ProjectVisual({
  project,
  compact = false,
  className,
}: ProjectVisualProps) {
  if (project.screenshotUrl) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-slate-200/80 bg-[#070b17] dark:border-slate-800/90",
          compact ? "h-48" : "h-56 sm:h-64",
          className
        )}
      >
        <Image
          src={project.screenshotUrl}
          alt={`${project.name} — ${project.title} preview`}
          fill
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/55 via-transparent to-transparent"
        />
        <span className="absolute top-3 left-3 rounded-lg border border-white/15 bg-slate-950/70 px-2.5 py-1 font-mono text-xs font-medium text-slate-200 backdrop-blur-md">
          {project.code}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-slate-200/80 bg-slate-950 text-slate-100 dark:border-slate-800/90",
        compact ? "h-44" : "h-52 sm:h-56",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.16),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.4) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            {project.code} · {project.primaryCategory}
          </span>
          <span className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-300">
            Illustrative Architecture
          </span>
        </div>

        <IllustrationGraphic variant={project.illustrationVariant} />
      </div>
    </div>
  );
}

function IllustrationGraphic({
  variant,
}: {
  variant: Project["illustrationVariant"];
}) {
  switch (variant) {
    case "problemint":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative architecture workflow for Problemint complaint intelligence"
        >
          <defs>
            <linearGradient id="prob-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M72 55 H125 M195 55 H248"
            stroke="url(#prob-line)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <rect x="8" y="31" width="66" height="48" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="41" y="52" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">INTAKE</text>
          <text x="41" y="66" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontFamily="monospace">Reports</text>

          <rect x="125" y="23" width="72" height="64" rx="10" fill="#111C35" stroke="#3B82F6" />
          <text x="161" y="47" textAnchor="middle" fill="#60A5FA" fontSize="9" fontFamily="monospace">AI ENGINE</text>
          <text x="161" y="61" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="monospace">Cluster &amp;</text>
          <text x="161" y="72" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="monospace">Clarify</text>

          <rect x="248" y="18" width="104" height="32" rx="7" fill="#0F172A" stroke="#475569" />
          <text x="300" y="38" textAnchor="middle" fill="#C4B5FD" fontSize="9" fontFamily="monospace">Root-Cause Map</text>

          <rect x="248" y="60" width="104" height="32" rx="7" fill="#0F172A" stroke="#475569" />
          <text x="300" y="80" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="monospace">Knowledge Base</text>
        </svg>
      );

    case "darkshield":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative browser DOM scanner diagram for DarkShield"
        >
          <rect x="14" y="12" width="212" height="86" rx="8" fill="#0F172A" stroke="#334155" />
          <circle cx="28" cy="24" r="3" fill="#475569" />
          <circle cx="38" cy="24" r="3" fill="#475569" />
          <circle cx="48" cy="24" r="3" fill="#475569" />
          <rect x="26" y="38" width="118" height="14" rx="4" fill="#1E293B" />
          <rect x="26" y="59" width="184" height="26" rx="5" fill="#7C3AED" fillOpacity="0.14" stroke="#8B5CF6" strokeDasharray="3 3" />
          <text x="34" y="75" fill="#DDD6FE" fontSize="9" fontFamily="monospace">Flagged: Forced Action / Steps</text>

          <path d="M226 55 H256" stroke="#60A5FA" strokeWidth="2" />
          <rect x="256" y="22" width="90" height="66" rx="10" fill="#111C35" stroke="#3B82F6" />
          <text x="301" y="48" textAnchor="middle" fill="#60A5FA" fontSize="9.5" fontFamily="monospace">SHIELD</text>
          <text x="301" y="63" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="monospace">DOM Audit</text>
          <text x="301" y="76" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">UX Alerts</text>
        </svg>
      );

    case "hyperdemand":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative demand threshold diagram for HyperDemand-AI"
        >
          <line x1="20" y1="24" x2="340" y2="24" stroke="#F59E0B" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="20" y1="86" x2="340" y2="86" stroke="#EF4444" strokeOpacity="0.45" strokeDasharray="4 4" />
          <text x="24" y="19" fill="#FBBF24" fontSize="8.5" fontFamily="monospace">OVERSTOCK THRESHOLD</text>
          <text x="24" y="98" fill="#F87171" fontSize="8.5" fontFamily="monospace">SHORTAGE ALERT</text>
          <path
            d="M24 72 C70 68, 95 40, 145 48 C195 56, 220 30, 268 38 C302 43, 320 52, 338 35"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.5"
          />
          <path
            d="M235 41 L338 35"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="235" cy="41" r="4" fill="#60A5FA" />
          <text x="255" y="66" fill="#C4B5FD" fontSize="8.5" fontFamily="monospace">ML Forecast (Planned)</text>
        </svg>
      );

    case "mcbvision":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative MCB trip-time and XGBoost classification diagram"
        >
          <rect x="14" y="20" width="84" height="70" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="56" y="48" textAnchor="middle" fill="#60A5FA" fontSize="9.5" fontFamily="monospace">ESP32</text>
          <text x="56" y="63" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">Current / Trip</text>
          <path d="M98 55 H128" stroke="#3B82F6" strokeWidth="2" />
          <polyline
            points="128,70 144,70 154,28 164,82 174,55 198,55"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path d="M198 55 H226" stroke="#8B5CF6" strokeWidth="2" />
          <rect x="226" y="18" width="120" height="74" rx="8" fill="#111C35" stroke="#8B5CF6" />
          <text x="286" y="39" textAnchor="middle" fill="#C4B5FD" fontSize="9" fontFamily="monospace">XGBOOST CLASSIFIER</text>
          <text x="286" y="56" textAnchor="middle" fill="#4ADE80" fontSize="8.5" fontFamily="monospace">● Normal</text>
          <text x="286" y="70" textAnchor="middle" fill="#FBBF24" fontSize="8.5" fontFamily="monospace">● Abnormal</text>
          <text x="286" y="84" textAnchor="middle" fill="#F87171" fontSize="8.5" fontFamily="monospace">● Fail</text>
        </svg>
      );

    case "dataanalytics":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative data analytics and Power BI dashboard diagram"
        >
          <rect x="16" y="20" width="146" height="72" rx="8" fill="#0F172A" stroke="#334155" />
          <rect x="32" y="58" width="16" height="22" rx="3" fill="#3B82F6" />
          <rect x="56" y="44" width="16" height="36" rx="3" fill="#6366F1" />
          <rect x="80" y="34" width="16" height="46" rx="3" fill="#8B5CF6" />
          <rect x="104" y="50" width="16" height="30" rx="3" fill="#3B82F6" />
          <rect x="128" y="30" width="16" height="50" rx="3" fill="#60A5FA" />

          <rect x="178" y="20" width="166" height="32" rx="7" fill="#0F172A" stroke="#334155" />
          <text x="192" y="40" fill="#93C5FD" fontSize="9" fontFamily="monospace">Pandas EDA + Cleaning</text>

          <rect x="178" y="60" width="166" height="32" rx="7" fill="#0F172A" stroke="#334155" />
          <text x="192" y="80" fill="#C4B5FD" fontSize="9" fontFamily="monospace">SQL Queries · Power BI</text>
        </svg>
      );

    case "medivalut":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative medicine inventory tracking workflow"
        >
          <rect x="18" y="16" width="324" height="78" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="34" y="37" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">ITEM · STOCK · EXPIRY MONITOR</text>
          <line x1="30" y1="45" x2="330" y2="45" stroke="#1E293B" />
          <text x="34" y="62" fill="#E2E8F0" fontSize="9" fontFamily="monospace">CRUD Records · Search Index</text>
          <rect x="244" y="51" width="80" height="16" rx="4" fill="#10B981" fillOpacity="0.18" />
          <text x="284" y="62" textAnchor="middle" fill="#34D399" fontSize="8" fontFamily="monospace">IN STOCK</text>
          <text x="34" y="81" fill="#94A3B8" fontSize="9" fontFamily="monospace">Expiry Watch · File Storage</text>
          <rect x="244" y="70" width="80" height="16" rx="4" fill="#F59E0B" fillOpacity="0.18" />
          <text x="284" y="81" textAnchor="middle" fill="#FBBF24" fontSize="8" fontFamily="monospace">EXPIRY ALERT</text>
        </svg>
      );

    case "aistudycoach":
      return (
        <svg
          viewBox="0 0 360 110"
          className="h-24 w-full"
          role="img"
          aria-label="Illustrative AI Study Coach workflow"
        >
          <rect x="20" y="24" width="94" height="62" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="67" y="51" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="monospace">PLAN</text>
          <text x="67" y="66" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">Study Goals</text>

          <path d="M114 55 H136" stroke="#3B82F6" strokeWidth="2" />
          <rect x="136" y="24" width="94" height="62" rx="8" fill="#111C35" stroke="#6366F1" />
          <text x="183" y="51" textAnchor="middle" fill="#C4B5FD" fontSize="9" fontFamily="monospace">MONITOR</text>
          <text x="183" y="66" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="monospace">Progress</text>

          <path d="M230 55 H252" stroke="#8B5CF6" strokeWidth="2" />
          <rect x="252" y="24" width="90" height="62" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="297" y="51" textAnchor="middle" fill="#60A5FA" fontSize="9" fontFamily="monospace">IMPROVE</text>
          <text x="297" y="66" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">AI Guidance</text>
        </svg>
      );
  }
}
