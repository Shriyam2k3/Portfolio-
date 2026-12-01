export type SkillCategory =
  | "All"
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Auth"
  | "Tools"
  | "Core";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  iconName: string;
  inProjects?: boolean;
}

export const skillCategories: { id: SkillCategory; label: string }[] = [
  { id: "All", label: "All Skills" },
  { id: "Frontend", label: "Frontend Development" },
  { id: "Backend", label: "Backend Development" },
  { id: "Database", label: "Database & Caching" },
  { id: "Auth", label: "Auth & RBAC" },
  { id: "Languages", label: "Languages" },
  { id: "Tools", label: "Tools & Platforms" },
  { id: "Core", label: "Core Concepts" },
];

export const categoryGroups: {
  id: Exclude<SkillCategory, "All">;
  label: string;
}[] = [
  { id: "Frontend", label: "Frontend Development" },
  { id: "Backend", label: "Backend Development" },
  { id: "Database", label: "Database & Caching" },
  { id: "Auth", label: "Authentication & Authorization" },
  { id: "Languages", label: "Languages" },
  { id: "Tools", label: "Tools & Platforms" },
  { id: "Core", label: "Core Concepts" },
];

export const skillsData: SkillItem[] = [
  // Frontend Development
  { name: "React.js", category: "Frontend", iconName: "SiReact", inProjects: true },
  { name: "Next.js", category: "Frontend", iconName: "SiNextdotjs", inProjects: true },
  { name: "Tailwind CSS", category: "Frontend", iconName: "SiTailwindcss", inProjects: true },

  // Backend Development
  { name: "Node.js", category: "Backend", iconName: "SiNodedotjs", inProjects: true },
  { name: "Express.js", category: "Backend", iconName: "SiExpress", inProjects: true },
  { name: "REST API Design", category: "Backend", iconName: "TbApi", inProjects: true },
  { name: "WebSockets (Socket.io)", category: "Backend", iconName: "SiSocketdotio", inProjects: true },

  // Database & Caching
  { name: "MongoDB", category: "Database", iconName: "SiMongodb", inProjects: true },
  { name: "MySQL", category: "Database", iconName: "SiMysql" },
  { name: "PostgreSQL", category: "Database", iconName: "SiPostgresql" },
  { name: "Redis", category: "Database", iconName: "SiRedis" },

  // Authentication & Authorization
  { name: "JWT", category: "Auth", iconName: "SiJsonwebtokens", inProjects: true },
  { name: "Firebase Authentication", category: "Auth", iconName: "SiFirebase", inProjects: true },
  { name: "Passport.js", category: "Auth", iconName: "SiPassport" },
  { name: "RBAC", category: "Auth", iconName: "ShieldCheck", inProjects: true },

  // Languages
  { name: "JavaScript", category: "Languages", iconName: "SiJavascript", inProjects: true },
  { name: "TypeScript", category: "Languages", iconName: "SiTypescript", inProjects: true },
  { name: "C++", category: "Languages", iconName: "SiCplusplus" },
  { name: "Java", category: "Languages", iconName: "FaJava" },
  { name: "Python", category: "Languages", iconName: "SiPython" },
  { name: "SQL", category: "Languages", iconName: "TbSql" },

  // Tools & Platforms
  { name: "Git", category: "Tools", iconName: "SiGit", inProjects: true },
  { name: "GitHub", category: "Tools", iconName: "SiGithub", inProjects: true },
  { name: "Docker", category: "Tools", iconName: "SiDocker", inProjects: true },
  { name: "CI/CD", category: "Tools", iconName: "GitBranch" },
  { name: "Postman", category: "Tools", iconName: "SiPostman" },
  { name: "Vercel", category: "Tools", iconName: "SiVercel", inProjects: true },
  { name: "Render", category: "Tools", iconName: "SiRender" },

  // Core Concepts
  { name: "Data Structures & Algorithms", category: "Core", iconName: "Binary", inProjects: true },
  { name: "OOP", category: "Core", iconName: "Cpu" },
  { name: "DBMS", category: "Core", iconName: "Database" },
  { name: "Operating Systems", category: "Core", iconName: "Terminal" },
  { name: "Computer Networks", category: "Core", iconName: "Network" },
];
