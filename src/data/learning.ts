import type {
  LearningCategoryBlock,
  LearningTrack,
  RoadmapStage,
} from "@/types/portfolio";

/**
 * Learning Journey Data
 * ---------------------
 * Update active learning tracks, domains, or goals here.
 * Do not add fabricated progress percentages or completion dates.
 */
export const activeLearningTracks: LearningTrack[] = [
  {
    id: "advanced-java",
    title: "Advanced Java",
    focus: "Backend & OOP Depth",
    statusLabel: "Currently Learning",
    description:
      "Deepening object-oriented architecture, collections, exception handling, and RESTful backend service design.",
    topics: ["Collections Framework", "OOP Design", "REST APIs", "Modular Services"],
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    focus: "Algorithmic Fluency",
    statusLabel: "Currently Learning",
    description:
      "Practicing increasingly challenging problem patterns systematically to strengthen time-space analysis.",
    topics: ["Trees & Traversals", "Graph Algorithms", "Dynamic Programming", "Hashing"],
  },
  {
    id: "dbms-sql",
    title: "DBMS and SQL",
    focus: "Relational Data Systems",
    statusLabel: "Currently Learning",
    description:
      "Strengthening schema normalization, relational modeling, complex joins, and transaction concepts.",
    topics: ["Normalization", "Complex Joins", "Indexing Concepts", "Transactions"],
  },
  {
    id: "ai-ml",
    title: "AI/ML",
    focus: "Applied Machine Learning",
    statusLabel: "Currently Learning",
    description:
      "Studying supervised learning workflows, tabular modeling, feature engineering, and practical ML integration.",
    topics: ["XGBoost", "Feature Engineering", "Forecasting Concepts", "Applied Classification"],
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    focus: "End-to-End Applications",
    statusLabel: "Currently Learning",
    description:
      "Connecting clean, accessible frontend interfaces with structured backend APIs and persistent storage.",
    topics: ["Frontend + API Flow", "REST Integration", "MongoDB", "SQL Persistence"],
  },
  {
    id: "react-exploring",
    title: "React",
    focus: "Component UI Architecture",
    statusLabel: "Currently Exploring",
    description:
      "Exploring reusable React components, props/state flow, and interactive modern web interfaces.",
    topics: ["Components", "State & Props", "Responsive UI", "Routing Concepts"],
  },
];

export const learningDomains: LearningCategoryBlock[] = [
  {
    category: "Programming",
    items: ["Java", "C++", "Python", "C"],
    note: "Building clean syntax habits across OOP, procedural memory concepts, and scripting.",
  },
  {
    category: "Problem Solving",
    items: ["Data Structures", "Algorithms", "Competitive Programming"],
    note: "Regular practice on LeetCode, SkillRack, and CodeChef across core DSA patterns.",
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React (Currently Exploring)"],
    note: "Moving from core web fundamentals into modular React components.",
  },
  {
    category: "Data and AI",
    items: ["DBMS", "SQL", "MongoDB", "AI/ML", "Power BI"],
    note: "Connecting structured databases and analytics with applied machine learning workflows.",
  },
];

export const learningRoadmap: RoadmapStage[] = [
  {
    phase: "Foundation",
    title: "Core Languages & Coding Discipline",
    focus: "C, C++, Python, Java fundamentals & consistent platform practice",
    items: [
      "Built core programming fluency across C, C++, Python, and Java.",
      "Earned foundational certifications (NPTEL Python 92%, NPTEL Design Thinking Top 5%, Udemy DS in C).",
      "Practiced 2,450+ combined problems across SkillRack, LeetCode, and CodeChef.",
    ],
  },
  {
    phase: "Active Focus",
    title: "CS Core, Backend & Applied AI/ML",
    focus: "Advanced Java, Trees/Graphs/DP, DBMS & SQL, React Exploration",
    items: [
      "Tackling medium-to-hard DSA patterns and competitive programming challenges.",
      "Exploring React for modular UI development alongside full-stack fundamentals.",
      "Developing prototypes across Problemint, DarkShield, HyperDemand-AI, and MCB Vision.",
    ],
  },
  {
    phase: "Next Horizon",
    title: "Production Engineering & Collaboration",
    focus: "Real-world internships, open-source contributions, scalable systems",
    items: [
      "Build full-stack and AI-assisted applications with thorough testing and verification.",
      "Collaborate with fellow developers and contribute to open-source codebases.",
      "Apply core engineering discipline in software engineering internships.",
    ],
  },
];

export const engineeringGoals: string[] = [
  "Solve more challenging DSA problems across trees, graphs, and dynamic programming.",
  "Build well-architected, real-world full-stack software projects.",
  "Strengthen practical AI/ML modeling and deployment capabilities.",
  "Collaborate with developers and contribute to open-source repositories.",
  "Grow into a dependable software engineer ready for impactful engineering teams.",
];
