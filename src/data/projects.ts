import type { Project, ProjectCategory } from "@/types/portfolio";

/**
 * Projects Portfolio Data
 * -----------------------
 * To add a new project or update images/links:
 * 1. Place genuine screenshots inside public/projects/ (e.g. public/projects/problemint.png)
 * 2. Set screenshotUrl to "/projects/problemint.png" (leave null to display labeled architecture illustration)
 * 3. Add verified repoUrl / demoUrl only when confirmed.
 * DarkShield and ClauseGuard are unified under DarkShield.
 */
export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Software Development",
  "AI/ML",
  "Web Development",
  "Data Analytics",
  "Embedded Systems",
];

export const projects: Project[] = [
  {
    slug: "problemint",
    code: "PRJ-01",
    name: "PROBLEMINT",
    title: "AI-Powered Institutional Complaint Intelligence System",
    tagline:
      "Improves institutional complaint understanding, categorization, similarity detection, and root-cause resolution.",
    description:
      "An intelligent institutional complaint intelligence platform designed to improve complaint understanding, categorization, analysis, and resolution.",
    categories: ["AI/ML", "Software Development"],
    primaryCategory: "AI/ML",
    featured: true,
    prominence: "flagship",
    statusLabel: "Flagship System",
    technologies: ["Java", "REST APIs", "AI/ML", "CSV"],
    introduction:
      "Problemint is an institutional complaint intelligence concept focused on turning unstructured incoming complaints into categorized, deduplicated, and actionable operational insights.",
    problemStatement:
      "Institutions often handle large volumes of manually submitted complaints where duplicate issues, unclear descriptions, and scattered records slow down triage and root-cause resolution.",
    objective:
      "Streamline complaint intake and analysis so teams can quickly identify recurring issues, clarify ambiguous submissions early, and preserve solutions in a reusable knowledge base.",
    proposedSolution:
      "Combine structured REST API workflows and CSV data handling with AI-assisted categorization, similarity detection, clarification prompts, and analytics dashboards.",
    implementedFeatures: [
      "Complaint categorization and structured issue analysis",
      "Similar complaint detection to group recurring submissions",
      "AI clarification and pre-resolution workflow support",
      "Incident analysis and root-cause analysis views",
      "Operational dashboards, analytics, and knowledge base structure",
    ],
    architectureWorkflow: [
      "Complaint Intake & CSV / API Ingestion",
      "AI Categorization & Similar Complaint Detection",
      "Clarification & Pre-Resolution Guidance",
      "Incident / Root-Cause Analysis & Knowledge Base Storage",
    ],
    myContribution:
      "Designed the end-to-end complaint intelligence workflow, categorization logic, similarity/root-cause structure, and dashboard concept.",
    challengesAndLearning: [
      "Structuring unstructured complaint text into consistent categories and root-cause groupings.",
      "Designing a clean separation between API endpoints, CSV records, and analytics outputs.",
    ],
    futureImprovements: [
      "Inspect and align all repository endpoints and automated integration tests before publishing the repository link.",
      "Expand knowledge-base retrieval precision with verified institutional test datasets.",
    ],
    verificationNote:
      "Declared stack: Java, REST APIs, AI/ML, CSV. Specific internal implementation details will be linked directly after final repository inspection.",
    screenshotUrl: "/projects/problemint.jpg",
    expectedScreenshotPath: "/projects/problemint.jpg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "problemint",
  },
  {
    slug: "darkshield",
    code: "PRJ-02",
    name: "DARKSHIELD",
    title: "AI-Assisted Dark Pattern Detection System",
    tagline:
      "Browser-based detection of deceptive UX patterns, forced actions, repeated prompts, and cancellation friction.",
    description:
      "A browser-based solution designed to identify potentially deceptive interaction patterns in websites and applications.",
    categories: ["Web Development", "AI/ML"],
    primaryCategory: "Web Development",
    featured: true,
    prominence: "flagship",
    statusLabel: "Browser Extension",
    technologies: ["JavaScript", "Browser Extension", "AI/ML"],
    introduction:
      "DarkShield (unified with my earlier ClauseGuard naming) is a browser-based utility built to highlight manipulative UI flows and deceptive interaction patterns for everyday web users.",
    problemStatement:
      "Modern websites and subscription flows sometimes rely on dark patterns—such as hidden cancellation paths, repetitive nudges, or forced actions—that make informed user choices difficult.",
    objective:
      "Inspect user-facing browser interactions and surface clear, timely warnings when potentially deceptive patterns appear.",
    proposedSolution:
      "Run lightweight JavaScript monitoring within a browser extension paired with AI-assisted pattern analysis to flag excessive steps, repeated prompts, and forced interactions.",
    implementedFeatures: [
      "Deceptive interaction pattern detection in web interfaces",
      "User interaction monitoring across multi-step flows",
      "Excessive-step identification and cancellation difficulty analysis",
      "Repeated prompt detection and forced action detection",
    ],
    architectureWorkflow: [
      "Browser Extension Content Script Observes Page DOM & Flow Steps",
      "Pattern Heuristics & AI/ML Evaluator Inspect Interaction Cues",
      "Deceptive Pattern Classification (Forced Action / Nagging / Friction)",
      "In-Browser Alert & Clarity Summary for the User",
    ],
    myContribution:
      "Conceptualized and built the browser-extension detection workflow, DOM interaction checks, and dark-pattern taxonomy coverage.",
    challengesAndLearning: [
      "Distinguishing legitimate multi-step forms from intentionally obstructive user flows.",
      "Designing non-intrusive browser extension alerts that remain helpful without slowing page interaction.",
    ],
    futureImprovements: [
      "Publish verified repository link and browser extension screenshots.",
      "Expand evaluation coverage across more deceptive UI categories.",
    ],
    screenshotUrl: "/projects/darkshield.jpg",
    expectedScreenshotPath: "/projects/darkshield.jpg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "darkshield",
  },
  {
    slug: "hyperdemand-ai",
    code: "PRJ-03",
    name: "HYPERDEMAND-AI",
    title: "AI-Based Hyperlocal Demand Prediction System",
    tagline:
      "Rule-based demand forecasting prototype helping small retail shops prevent stockouts and overstocking.",
    description:
      "A demand prediction solution designed to help small retail shops make better inventory decisions.",
    categories: ["AI/ML", "Software Development"],
    primaryCategory: "AI/ML",
    featured: true,
    prominence: "flagship",
    statusLabel: "Rule-Based Prototype",
    technologies: ["Python", "Machine Learning (Planned)"],
    introduction:
      "HyperDemand-AI addresses inventory uncertainty for small retail stores by turning historical sales patterns and seasonal context into clear restock and overstock signals.",
    problemStatement:
      "Small local retailers rarely have enterprise forecasting tools, leading to frequent shortages on fast-moving items and capital tied up in overstocked goods.",
    objective:
      "Provide accessible product-wise demand guidance and actionable shortage/overstock alerts tailored to small retail operations.",
    proposedSolution:
      "Start with an interpretable Python rule-based prototype using historical sales and contextual factors, structured cleanly so trained ML models can plug in as data grows.",
    implementedFeatures: [
      "Rule-based prototype for product-wise demand estimation",
      "Inventory shortage alerts for low-stock risk items",
      "Overstock alerts for slow-moving stock",
      "Historical sales analysis with seasonal and contextual factors",
    ],
    plannedFeatures: [
      "Future machine learning model integration to augment and refine rule-based predictions",
      "Automated retraining workflow as store transaction history accumulates",
    ],
    architectureWorkflow: [
      "Historical Sales & Seasonal/Contextual Inputs",
      "Implemented: Python Rule-Based Demand Prototype",
      "Planned: Trained Machine Learning Forecasting Layer",
      "Product-Wise Demand Output, Shortage Alerts & Overstock Alerts",
    ],
    myContribution:
      "Designed the demand-alert logic, structured the historical and seasonal feature inputs, and built the Python rule-based prototype.",
    challengesAndLearning: [
      "Keeping the current rule-based prototype transparent and reliable even without large historical ML datasets.",
      "Clearly separating implemented deterministic heuristics from future ML forecasting goals.",
    ],
    futureImprovements: [
      "Integrate and benchmark trained ML regression/time-series models against the rule-based baseline.",
      "Add real application screenshots and repository link once finalized.",
    ],
    screenshotUrl: "/projects/hyperdemand-ai.svg",
    expectedScreenshotPath: "/projects/hyperdemand-ai.svg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "hyperdemand",
  },
  {
    slug: "mcb-vision",
    code: "PRJ-04",
    name: "MCB VISION",
    title: "Intelligent MCB Short-Circuit Test Monitoring and Analysis System",
    tagline:
      "Hardware-assisted electrical monitoring concept pairing ESP32 telemetry with XGBoost trip-time classification.",
    description:
      "An automated Miniature Circuit Breaker (MCB) testing concept combining electrical parameter monitoring, trip-time analysis, and ML classification.",
    categories: ["Embedded Systems", "AI/ML"],
    primaryCategory: "Embedded Systems",
    featured: true,
    prominence: "flagship",
    statusLabel: "Embedded + ML Concept",
    technologies: ["Python", "XGBoost", "ESP32"],
    introduction:
      "MCB Vision explores how embedded microcontroller monitoring and gradient-boosted machine learning can assist in analyzing Miniature Circuit Breaker short-circuit test behavior.",
    problemStatement:
      "Evaluating MCB trip-time reliability manually across repeated test cycles is time-consuming and can miss subtle abnormal response patterns prior to failure.",
    objective:
      "Automate electrical parameter capture and classify breaker behavior cleanly into Normal, Abnormal, or Fail states.",
    proposedSolution:
      "Pair ESP32-based electrical monitoring concepts with Python processing and an XGBoost classifier trained to predict trip-time and fault status.",
    implementedFeatures: [
      "Automated MCB testing workflow concept",
      "Electrical parameter monitoring integration with ESP32",
      "Trip-time analysis across test runs",
      "Normal / Abnormal / Fail classification",
      "Machine-learning-based prediction using XGBoost",
    ],
    architectureWorkflow: [
      "ESP32 Electrical Parameter & Trip-Time Acquisition",
      "Python Signal & Feature Preprocessing",
      "XGBoost Classification & Prediction Model",
      "Diagnostic Output: Normal / Abnormal / Fail",
    ],
    myContribution:
      "Worked on the system concept, Python/XGBoost predictive classification pipeline, and ESP32 parameter integration flow.",
    challengesAndLearning: [
      "Translating electrical trip-time domain constraints into structured tabular features for XGBoost.",
      "Designing clear safety-oriented diagnostic classes (Normal, Abnormal, Fail).",
    ],
    futureImprovements: [
      "Attach hardware test bench visuals or dashboard screenshots when documented.",
      "Publish verified repository code and evaluation notebooks.",
    ],
    screenshotUrl: "/projects/mcb-vision.jpg",
    expectedScreenshotPath: "/projects/mcb-vision.jpg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "mcbvision",
  },
  {
    slug: "data-analytics-portfolio",
    code: "PRJ-05",
    name: "DATA ANALYTICS PORTFOLIO",
    title: "Real-World Data Analytics & Business Intelligence Collection",
    tagline:
      "End-to-end data cleaning, exploratory data analysis, statistical insights, and Power BI dashboards.",
    description:
      "A collection of data analytics projects using real-world datasets.",
    categories: ["Data Analytics"],
    primaryCategory: "Data Analytics",
    featured: false,
    prominence: "standard",
    statusLabel: "Analytics Collection",
    technologies: ["Python", "Pandas", "Matplotlib", "Power BI", "SQL"],
    introduction:
      "A curated collection of exploratory data analysis and business intelligence exercises focused on turning raw, messy datasets into clear visual insights.",
    problemStatement:
      "Raw datasets commonly contain missing values, inconsistent formatting, and hidden trends that require disciplined cleaning and visual exploration before decisions can be made.",
    objective:
      "Practice end-to-end analytical workflows—from SQL/Pandas data preparation through statistical summaries and executive-ready dashboards.",
    proposedSolution:
      "Combine Python (Pandas, Matplotlib) notebooks and SQL queries for cleaning and EDA with interactive Power BI dashboards for visual reporting.",
    implementedFeatures: [
      "Data cleaning and preprocessing across real-world datasets",
      "Exploratory Data Analysis (EDA) and statistical insight discovery",
      "Custom visual plots using Matplotlib",
      "Interactive Power BI dashboards and SQL-backed aggregations",
    ],
    architectureWorkflow: [
      "Raw Dataset Ingestion & SQL Querying",
      "Data Cleaning & Transformation in Pandas",
      "Exploratory Statistical Analysis & Matplotlib Visuals",
      "Interactive Power BI Dashboard Reporting",
    ],
    myContribution:
      "Performed data cleaning, EDA, chart generation in Python, SQL querying, and Power BI dashboard design.",
    challengesAndLearning: [
      "Handling missing/inconsistent values cleanly without distorting underlying distributions.",
      "Choosing chart types and dashboard layouts that communicate insights clearly at a glance.",
    ],
    futureImprovements: [
      "Add dashboard screenshots under public/projects/data-analytics.png.",
      "Publish organized notebooks and Power BI documentation on GitHub.",
    ],
    screenshotUrl: "/projects/data-analytics.svg",
    expectedScreenshotPath: "/projects/data-analytics.svg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "dataanalytics",
  },
  {
    slug: "medivalut",
    code: "PRJ-06",
    name: "MEDIVALUT",
    title: "Medicine Inventory Management System",
    tagline:
      "Python inventory application simplifying medicine stock management, search, and expiry monitoring.",
    description:
      "A medicine inventory management system designed to simplify medicine stock management and expiry monitoring.",
    categories: ["Software Development"],
    primaryCategory: "Software Development",
    featured: false,
    prominence: "standard",
    statusLabel: "Python Application",
    technologies: ["Python"],
    introduction:
      "MediValut is a focused Python application designed to help manage medicine inventory records reliably with built-in expiry awareness.",
    problemStatement:
      "Manual tracking of medicine stock quantities and expiration dates is error-prone and increases the risk of missed expiries or stockouts.",
    objective:
      "Deliver a straightforward, dependable inventory workflow supporting full CRUD operations, fast search, and expiry monitoring.",
    proposedSolution:
      "Build a modular Python application backed by persistent file-based storage to track medicine batches, stock counts, and expiry dates.",
    implementedFeatures: [
      "Add, update, delete, and search medicine records",
      "Stock tracking across inventory items",
      "Expiry monitoring to surface expiring medicines",
      "File-based persistent data storage",
    ],
    architectureWorkflow: [
      "User Command / Menu Interface in Python",
      "CRUD & Search Logic Layer",
      "Stock & Expiry Validation Checks",
      "File-Based Storage Persistence",
    ],
    myContribution:
      "Designed and implemented the complete Python CRUD workflow, search logic, expiry checks, and file-based persistence.",
    challengesAndLearning: [
      "Ensuring reliable file-based read/write operations and clean input validation.",
      "Structuring modular Python functions for maintainable inventory operations.",
    ],
    futureImprovements: [
      "Add database-backed persistence (SQLite/SQL) and a web or desktop UI.",
      "Publish repository link and application screenshots.",
    ],
    screenshotUrl: "/projects/medivalut.jpg",
    expectedScreenshotPath: "/projects/medivalut.jpg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "medivalut",
  },
  {
    slug: "ai-study-coach",
    code: "PRJ-07",
    name: "AI STUDY COACH",
    title: "AI-Powered Study Assistance Platform",
    tagline:
      "AI-powered learning support platform helping students plan, monitor, and improve their study workflow.",
    description:
      "An AI-powered study assistance platform designed to help students plan, monitor and improve their learning.",
    categories: ["AI/ML", "Web Development"],
    primaryCategory: "AI/ML",
    featured: false,
    prominence: "standard",
    statusLabel: "Web Platform",
    technologies: ["AI/ML", "Python", "Web Technologies"],
    introduction:
      "AI Study Coach is an AI-assisted educational platform aimed at helping students organize study schedules, monitor consistency, and improve learning outcomes.",
    problemStatement:
      "Students balancing multiple technical subjects often struggle to structure study plans and monitor progress consistently over time.",
    objective:
      "Create an intuitive web-based study companion that supports structured planning, progress monitoring, and AI-assisted learning guidance.",
    proposedSolution:
      "Combine Python and AI/ML logic with web technologies to give students a unified space for planning and monitoring their learning journey.",
    implementedFeatures: [
      "Study planning assistance",
      "Learning progress monitoring",
      "AI-assisted guidance to improve learning",
    ],
    architectureWorkflow: [
      "Web Interface for Student Study Input",
      "Python & AI/ML Processing Layer",
      "Study Planning & Monitoring Feedback Loop",
    ],
    myContribution:
      "Designed the core platform concept and connected the Python/AI workflow with web interfaces.",
    challengesAndLearning: [
      "Keeping the student workflow simple and focused rather than overwhelming users with complex controls.",
    ],
    futureImprovements: [
      "Document verified repository modules and add live screenshots.",
      "Expand adaptive study recommendations based on student goals.",
    ],
    screenshotUrl: "/projects/ai-study-coach.svg",
    expectedScreenshotPath: "/projects/ai-study-coach.svg",
    repoUrl: null,
    demoUrl: null,
    illustrationVariant: "aistudycoach",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
