/**
 * Centralized Profile Configuration
 * ---------------------------------
 * Verified against your latest Resume PDF and credentials.
 * Edit CGPA, emails, social links, or resume PDF path here.
 */
export const profile = {
  name: "Kavinesh M.",
  shortName: "Kavinesh",
  handle: "Kavinesh2008",
  location: "Coimbatore, Tamil Nadu",
  greeting: "Hi, I'm Kavinesh 👋",
  heroHeading: "Building Ideas Into Impactful Software.",
  headline: "Software Developer | AI/ML Enthusiast | Problem Solver",
  heroIntroduction:
    "2nd-Year CSE Student (CGPA 9.33) building practical software, exploring AI/ML, and solving algorithmic problems.",
  professionalStatement:
    "Open to internships, real-world software projects, and developer collaborations.",
  aboutIntroduction: [
    "Second-year Computer Science and Engineering student at Sri Eshwar College of Engineering (CGPA 9.33 / 10).",
    "Passionate about Software Development, AI/ML, and Data Structures & Algorithms.",
    "Focused on turning real-world ideas into clean, practical software applications.",
  ],
  interests: [
    "Full-Stack Development",
    "AI & Machine Learning",
    "Data Structures & Algorithms",
  ],
  availability: {
    show: true,
    primaryLabel: "Open to Internship Opportunities & Collaborations",
    items: [
      "Open to internship opportunities",
      "Interested in real-world software projects",
      "Open to technical collaborations",
      "Happy to connect with developers & tech professionals",
    ],
  },
  cgpa: "9.33",
  degree: "B.E. Computer Science and Engineering",
  college: "Sri Eshwar College of Engineering",
  academicPeriod: "2025–2029",
  social: {
    github: "https://github.com/Kavinesh2008",
    linkedin: "https://www.linkedin.com/in/kavinesh-m-593ab7380/",
    leetcode: "https://leetcode.com/u/Kavinesh_M",
    codechef: "https://www.codechef.com/users/kavinesh_m",
    hackerrank: "https://www.hackerrank.com/profile/kavineshm2008",
    skillrack:
      "https://www.skillrack.com/faces/resume.xhtml?id=557927&key=0326b56ceeac65f88800064e4b5b22de09819d8a",
  },
  contact: {
    email: "kavineshm2008@gmail.com",
    collegeEmail: "kavinesh.m2025cse@sece.ac.in",
    message:
      "Always happy to connect with developers, collaborate on interesting projects, and explore internship opportunities.",
    formEndpoint: null as string | null,
  },
  resume: {
    pdfPath: "/resume.pdf",
    downloadFileName: "Kavinesh_M_Resume.pdf",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://kavinesh-portfolio.vercel.app",
};
