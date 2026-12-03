import type { SkillItem } from "@/types/portfolio";

/**
 * Technical Skills Data
 * ---------------------
 * Visual-first concise skill labels & descriptions.
 */
export const skillCategories: SkillItem["category"][] = [
  "Programming Languages",
  "Frontend Development",
  "Databases",
  "AI/ML",
  "Core Concepts",
  "Tools",
  "Current Learning",
];

export const skills: SkillItem[] = [
  // Programming Languages
  {
    name: "C",
    category: "Programming Languages",
    description: "Pointers, memory layout, and core data structure implementation.",
  },
  {
    name: "C++",
    category: "Programming Languages",
    description: "STL containers and algorithmic problem solving.",
  },
  {
    name: "Java",
    category: "Programming Languages",
    description: "Object-oriented design and backend API foundations.",
  },
  {
    name: "Python",
    category: "Programming Languages",
    description: "Scripting, data analysis, and ML prototyping.",
  },
  {
    name: "SQL",
    category: "Programming Languages",
    description: "Relational queries, joins, and aggregations.",
  },

  // Frontend Development
  {
    name: "HTML",
    category: "Frontend Development",
    description: "Semantic markup and accessible document structure.",
  },
  {
    name: "CSS",
    category: "Frontend Development",
    description: "Responsive Flexbox/Grid layouts and modern styling.",
  },
  {
    name: "JavaScript",
    category: "Frontend Development",
    description: "DOM logic, browser extensions, and interactive UI.",
  },
  {
    name: "React",
    category: "Frontend Development",
    description: "Component architecture, props, state, and UI composition.",
    status: "Currently Exploring",
  },

  // Databases
  {
    name: "MySQL",
    category: "Databases",
    description: "Relational schemas, indexing basics, and structured queries.",
  },
  {
    name: "MongoDB",
    category: "Databases",
    description: "Document data modeling and NoSQL storage.",
  },
  {
    name: "SQL",
    category: "Databases",
    description: "Normalization and relational data integrity.",
  },

  // AI/ML
  {
    name: "Classification",
    category: "AI/ML",
    description: "Supervised predictive modeling (e.g., XGBoost fault states).",
  },
  {
    name: "Regression",
    category: "AI/ML",
    description: "Continuous target estimation and trend modeling.",
  },
  {
    name: "Feature Selection",
    category: "AI/ML",
    description: "Preparing and selecting high-signal tabular features.",
  },
  {
    name: "Model Evaluation",
    category: "AI/ML",
    description: "Evaluating accuracy, generalization, and error trade-offs.",
  },

  // Core Concepts
  {
    name: "Data Structures",
    category: "Core Concepts",
    description: "Arrays, linked lists, stacks, queues, trees, graphs, hashing.",
  },
  {
    name: "Algorithms",
    category: "Core Concepts",
    description: "Searching, sorting, recursion, and dynamic programming.",
  },
  {
    name: "Object-Oriented Programming",
    category: "Core Concepts",
    description: "Abstraction, encapsulation, inheritance, polymorphism.",
  },
  {
    name: "DBMS",
    category: "Core Concepts",
    description: "ER modeling, normalization, and transactions.",
  },

  // Tools
  {
    name: "Git",
    category: "Tools",
    description: "Branching, commits, and version control workflows.",
  },
  {
    name: "GitHub",
    category: "Tools",
    description: "Repository hosting and project collaboration.",
  },
  {
    name: "VS Code",
    category: "Tools",
    description: "Primary IDE for multi-language coding and debugging.",
  },
  {
    name: "Power BI",
    category: "Tools",
    description: "Interactive visual dashboards and business insights.",
  },

  // Current Learning
  {
    name: "Advanced Java",
    category: "Current Learning",
    description: "Collections, clean backend services, and REST APIs.",
    status: "In Progress",
  },
  {
    name: "DSA",
    category: "Current Learning",
    description: "Harder trees, graphs, and dynamic programming problems.",
    status: "In Progress",
  },
  {
    name: "DBMS and SQL",
    category: "Current Learning",
    description: "Complex relational queries and schema design.",
    status: "In Progress",
  },
  {
    name: "AI/ML",
    category: "Current Learning",
    description: "Applied machine learning pipelines and integration.",
    status: "In Progress",
  },
  {
    name: "Full-Stack Development",
    category: "Current Learning",
    description: "End-to-end UI, REST APIs, and database apps.",
    status: "In Progress",
  },
  {
    name: "React",
    category: "Current Learning",
    description: "Building reusable interactive frontend components.",
    status: "Currently Exploring",
  },
];
