import type { EducationEntry } from "@/types/portfolio";

/**
 * Centralized Education Timeline
 * ------------------------------
 * Verified directly against your Resume PDF.
 */
export const educationTimeline: EducationEntry[] = [
  {
    id: "sece-be-cse",
    institution: "Sri Eshwar College of Engineering, Coimbatore",
    qualification: "B.E. Computer Science and Engineering",
    period: "2025 – 2029",
    scoreLabel: "CGPA",
    scoreValue: "9.33 / 10",
    status: "Second Year",
    highlights: [
      "Core focus: Data Structures, Algorithms, OOP, DBMS, and AI/ML.",
      "Active competitive programmer across SkillRack, LeetCode, CodeChef, and HackerRank.",
    ],
  },
  {
    id: "svm-higher-secondary",
    institution: "Sri Vidhya Mandir Matric Higher Secondary School, Namakkal",
    qualification: "Higher Secondary Certificate (HSC)",
    period: "2024 – 2025",
    scoreLabel: "Percentage",
    scoreValue: "96.8%",
    highlights: [
      "Strong foundation in Mathematics and Computer Science.",
    ],
  },
  {
    id: "kalaimagal-sslc",
    institution: "Kalaimagal Matric Higher Secondary School, Namakkal",
    qualification: "Secondary School Leaving Certificate (SSLC)",
    period: "2022 – 2023",
    scoreLabel: "Percentage",
    scoreValue: "94.5%",
    highlights: [
      "Completed secondary schooling with academic distinction.",
    ],
  },
];
