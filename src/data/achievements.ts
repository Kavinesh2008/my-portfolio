import type { Achievement } from "@/types/portfolio";

/**
 * Achievements & Certifications Data
 * ----------------------------------
 * Verified directly against your uploaded authentic certificates and offer letter.
 */
export const achievements: Achievement[] = [
  {
    id: "nptel-iit-ropar-winter-2026",
    title: "NPTEL Winter Internship 2026",
    issuer: "IIT Ropar · NPTEL",
    year: "Nov–Dec 2026",
    category: "Internship",
    badge: "Selected · 8 Weeks",
    summary:
      "Selected for the 8-week NPTEL Winter Internship 2026 at IIT Ropar under Prof. Sudarshan Iyengar.",
    details: [
      "Internship ID: WIN26NOV103 · Duration: 01/11/2026 – 31/12/2026 (Online).",
      "Mentor: Prof. Sudarshan Iyengar, IIT Ropar.",
    ],
    certificateImage: "/certificates/nptel-iit-ropar-winter-2026.jpg",
    certificatePdf: "/certificates/iit-ropar-winter-internship-2026.pdf",
    credentialId: "WIN26NOV103",
    credentialUrl: null,
  },
  {
    id: "akshaya-hackathon-first-prize",
    title: "First Prize — BizAnalysis (ACET Techfest)",
    issuer: "Akshaya College of Engineering & Technology",
    year: "Feb 2026",
    category: "Hackathon",
    badge: "1st Prize · ₹1,000",
    summary:
      "Won First Prize in BizAnalysis (CS & BS) at ACET Techfest National Level Technical Symposium.",
    details: [
      "Event: ACET Techfest — Department of CS & BS (27/02/2026).",
      "Awarded 1st Prize & ₹1,000 cash award for structured business analysis.",
    ],
    certificateImage: "/certificates/akshaya-hackathon-bizanalysis.jpg",
    credentialUrl: null,
  },
  {
    id: "nptel-joy-of-computing-python",
    title: "The Joy of Computing using Python",
    issuer: "NPTEL · IIT Madras",
    year: "Jan–Apr 2026",
    category: "Certification",
    badge: "Elite + Gold · 92%",
    summary:
      "Scored 92% (24.94/25 assignments, 67.5/75 proctored exam) among 21,919 certified candidates.",
    details: [
      "Roll No: NPTEL26CS84S462000214 · 12-week course (4 credits).",
      "Elite + Gold distinction from IIT Madras.",
    ],
    certificateImage: "/certificates/nptel-joy-of-computing-python.jpg",
    credentialId: "NPTEL26CS84S462000214",
    credentialUrl: null,
  },
  {
    id: "nptel-design-thinking-primer",
    title: "Design Thinking - A Primer",
    issuer: "NPTEL · IIT Madras",
    year: "Jul–Aug 2026",
    category: "Certification",
    badge: "Elite + Top 5% · 79%",
    summary:
      "Ranked in the Top 5% with a 79% consolidated score (24.17/25 assignments, 54/75 exam).",
    details: [
      "Roll No: NPTEL26MG84S873200974 · 4-week course (2 credits).",
      "Top 5% Topper among 8,270 certified candidates.",
    ],
    certificateImage: "/certificates/nptel-design-thinking.jpg",
    credentialId: "NPTEL26MG84S873200974",
    credentialUrl: null,
  },
  {
    id: "udemy-mastering-ds-c",
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy · Abdul Bari",
    year: "Apr 2026",
    category: "Certification",
    badge: "76 Hours",
    summary:
      "Completed 76 hours of deep DSA coursework covering pointers, trees, graphs, sorting, and DP.",
    details: [
      "Instructor: Abdul Bari · Completed April 7, 2026.",
      "Certificate No: UC-67869fe7-f893-4715-82af-62432662467e.",
    ],
    certificateImage: "/certificates/udemy-dsa-c-cpp.jpg",
    credentialId: "UC-67869fe7-f893-4715-82af-62432662467e",
    credentialUrl: "https://ude.my/UC-67869fe7-f893-4715-82af-62432662467e",
  },
  {
    id: "udemy-c-for-beginners",
    title: "C Programming For Beginners - Master the C Language",
    issuer: "Udemy · GeeksforGeeks",
    year: "Nov 2025",
    category: "Certification",
    badge: "37 Hours",
    summary:
      "37-hour foundational C language course covering memory, arrays, functions, and pointers.",
    details: [
      "Instructor: GeeksforGeeks (GfG) · Completed Nov. 29, 2025.",
      "Certificate No: UC-92fb3c3b-48d1-4c4b-8c1d-0bcb38a85104.",
    ],
    certificateImage: "/certificates/udemy-c-programming.jpg",
    credentialId: "UC-92fb3c3b-48d1-4c4b-8c1d-0bcb38a85104",
    credentialUrl: "https://ude.my/UC-92fb3c3b-48d1-4c4b-8c1d-0bcb38a85104",
  },
  {
    id: "microsoft-cloud-service-types",
    title: "Describe Cloud Service Types",
    issuer: "Microsoft Learn",
    year: "Jul 2026",
    category: "Cloud",
    badge: "Completed",
    summary:
      "Completed Microsoft Learn module covering IaaS, PaaS, and SaaS cloud service models.",
    details: ["Completed July 15, 2026 via Microsoft Learn."],
    certificateImage: "/certificates/microsoft-cloud-service-types.png",
    credentialUrl: null,
  },
  {
    id: "microsoft-cloud-benefits",
    title: "Describe the Benefits of Using Cloud Services",
    issuer: "Microsoft Learn",
    year: "Jul 2026",
    category: "Cloud",
    badge: "Completed",
    summary:
      "Completed Microsoft Learn module on high availability, scalability, elasticity, and cloud reliability.",
    details: ["Completed July 14, 2026 via Microsoft Learn."],
    certificateImage: "/certificates/microsoft-cloud-benefits.jpg",
    credentialUrl: null,
  },
  {
    id: "microsoft-cloud-computing",
    title: "Describe Cloud Computing",
    issuer: "Microsoft Learn",
    year: "Jul 2026",
    category: "Cloud",
    badge: "Completed",
    summary:
      "Completed Microsoft Learn foundational module on cloud architecture and shared responsibility.",
    details: ["Completed July 14, 2026 via Microsoft Learn."],
    certificateImage: "/certificates/microsoft-cloud-computing.png",
    credentialUrl: null,
  },
  {
    id: "infosys-c-programming-101",
    title: "C Programming 101",
    issuer: "Infosys Springboard",
    year: "Jan 2026",
    category: "Certification",
    badge: "Completed",
    summary:
      "Completed C Programming 101 covering core C syntax, control flow, arrays, functions, and structured problem solving.",
    details: [
      "Completed January 5, 2026 · Issued January 8, 2026 via Infosys Springboard.",
      "Credential verification available via Infosys OnWingspan.",
    ],
    certificateImage: "/certificates/infosys-c-programming-101.png",
    credentialUrl: "https://verify.onwingspan.com",
  },
];
