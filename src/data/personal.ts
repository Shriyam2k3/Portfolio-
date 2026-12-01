export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
  phone: string;
}

export interface PersonalInfo {
  name: string;
  monogram: string;
  headline: string;
  heroDescription: string;
  aboutIntro: string;
  aboutDetails: string;
  education: {
    institution: string;
    degree: string;
    duration: string;
    graduation: string;
    location: string;
  };
  socials: SocialLinks;
  resumeUrl: string;
  resumeFilename: string;
  profilePhoto: string;
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  pillars: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const personalData: PersonalInfo = {
  name: "Shriyam Rastogi",
  monogram: "SR",
  headline: "Full Stack Developer",
  heroDescription:
    "I'm a final-year Computer Science student at VIT Bhopal University graduating in May 2027, seeking Junior Software Engineer and Full Stack Developer roles. I build full-stack web applications end to end—such as delivery software that assigns drivers based on distance and capacity.",
  aboutIntro:
    "I am a final-year B.Tech Computer Science Engineering student at VIT Bhopal University (graduating May 2027), actively seeking Junior Software Engineer and Full Stack Developer opportunities.",
  aboutDetails:
    "I enjoy turning practical problems into working full-stack software—from logistics platforms that assign drivers using Haversine distance and vehicle capacity checks, to car rental booking systems with server-side availability validation, and real-time hospital dashboards synchronized with Socket.IO. Alongside building applications with React, Next.js, Node.js, Express.js, and MongoDB, I have solved 300+ data structures and algorithms problems on LeetCode.",
  education: {
    institution: "VIT Bhopal University",
    degree: "B.Tech in Computer Science Engineering",
    duration: "July 2023 – May 2027",
    graduation: "May 2027",
    location: "Bhopal, Madhya Pradesh, India",
  },
  socials: {
    github: "https://github.com/Shriyam2k3",
    linkedin: "https://linkedin.com/in/shriyam-rastogi-250857280/",
    leetcode: "https://leetcode.com/u/Shriyam2k3/",
    email: "shriyamrastogi123@gmail.com",
    phone: "895-764-3317",
  },
  resumeUrl: "/resume/Shriyam_Rastogi_Resume.pdf",
  resumeFilename: "Shriyam_Rastogi_Resume.pdf",
  profilePhoto: "/images/profile.jpeg",
  stats: [
    {
      label: "Featured Projects",
      value: "3",
      description: "Full-Stack Web Applications",
    },
    {
      label: "LeetCode Problems Solved",
      value: "300+",
      description: "Data Structures & Algorithms",
    },
    {
      label: "B.Tech CSE Graduation",
      value: "May 2027",
      description: "VIT Bhopal University",
    },
  ],
  pillars: [
    {
      title: "Backend & API Design",
      description:
        "Designing RESTful APIs with Node.js and Express.js, handling validation, pricing engines, and role-based access control.",
      icon: "Code2",
    },
    {
      title: "Full Stack Development",
      description:
        "Building responsive interfaces in React.js and Next.js backed by MongoDB, SQL databases, and real-time Socket.IO events.",
      icon: "Layers",
    },
    {
      title: "Algorithmic Problem Solving",
      description:
        "Solved 300+ DSA problems on LeetCode and applied algorithms like Haversine distance matching in real projects.",
      icon: "Sparkles",
    },
    {
      title: "Practical AI & Tooling",
      description:
        "Integrating Groq and Gemini APIs for address parsing and assistant workflows, alongside Git, Docker, and cloud hosting.",
      icon: "Rocket",
    },
  ],
};
