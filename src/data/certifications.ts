export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  skillsAcquired: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    id: "apna-college-fullstack",
    title: "Full Stack Web Development",
    issuer: "Apna College",
    category: "Full Stack Development",
    description:
      "Completed training in full-stack web development covering frontend interfaces, backend API development, database integration, and authentication workflows.",
    skillsAcquired: [
      "React.js",
      "Node.js & Express.js",
      "REST API Design",
      "MongoDB",
      "Authentication",
    ],
  },
  {
    id: "mp-online-se-ai",
    title: "Advanced Soft Engineering and AI Foundation",
    issuer: "MP Online Limited",
    category: "Software Engineering & AI",
    description:
      "Completed certification in software engineering principles, object-oriented design fundamentals, and foundational artificial intelligence concepts.",
    skillsAcquired: [
      "Software Engineering Principles",
      "OOP & System Structure",
      "AI Foundations",
    ],
  },
];
