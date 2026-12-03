export type ProjectCategory =
  | "Software Development"
  | "AI/ML"
  | "Web Development"
  | "Data Analytics"
  | "Embedded Systems";

export interface Project {
  slug: string;
  code: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  primaryCategory: ProjectCategory;
  featured: boolean;
  prominence: "flagship" | "standard";
  statusLabel: string;
  technologies: string[];
  /** Visual-first concise summary bullets for quick scanning */
  quickBullets?: string[];
  introduction: string;
  problemStatement: string;
  objective: string;
  proposedSolution: string;
  implementedFeatures: string[];
  plannedFeatures?: string[];
  architectureWorkflow: string[];
  myContribution: string;
  challengesAndLearning: string[];
  futureImprovements: string[];
  verificationNote?: string;
  /** Real application screenshot when available */
  screenshotUrl: string | null;
  expectedScreenshotPath?: string;
  /** Generated/illustrative cover visual when real screenshot is not available */
  coverImageUrl?: string;
  illustrationVariant?:
    | "problemint"
    | "darkshield"
    | "hyperdemand"
    | "mcbvision"
    | "dataanalytics"
    | "medivalut"
    | "aistudycoach";
  repoUrl: string | null;
  demoUrl: string | null;
}

export interface SkillItem {
  name: string;
  category:
    | "Programming Languages"
    | "Frontend Development"
    | "Databases"
    | "AI/ML"
    | "Tools"
    | "Core Concepts"
    | "Current Learning";
  description: string;
  status?: "Currently Exploring" | "In Progress";
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Certification" | "Hackathon" | "Internship" | "Cloud";
  badge?: string;
  summary: string;
  details: string[];
  /** Real certificate image under public/certificates/ */
  certificateImage: string | null;
  /** Optional PDF document under public/certificates/ */
  certificatePdf?: string | null;
  credentialId?: string | null;
  credentialUrl: string | null;
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status?: string;
  highlights: string[];
}

export interface CompetitivePlatform {
  id: string;
  name: string;
  metric: string;
  metricLabel: string;
  handle: string | null;
  profileUrl: string;
  note: string;
}

export interface TopicGroup {
  group: string;
  topics: string[];
}

export interface LearningTrack {
  id: string;
  title: string;
  focus: string;
  statusLabel: string;
  description: string;
  topics: string[];
}

export interface LearningCategoryBlock {
  category: "Programming" | "Problem Solving" | "Web Development" | "Data and AI";
  items: string[];
  note: string;
}

export interface RoadmapStage {
  phase: string;
  title: string;
  focus: string;
  items: string[];
}
