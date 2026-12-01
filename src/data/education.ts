export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  description: string;
  courses: string[];
}

export const educationData: EducationItem[] = [
  {
    institution: "VIT Bhopal University",
    degree: "B.Tech in Computer Science Engineering",
    duration: "July 2023 – May 2027",
    location: "Bhopal, MP, India",
    description:
      "Final-year Computer Science Engineering undergraduate (graduating May 2027) building a strong foundation in algorithms, software design, databases, and full-stack web development.",
    courses: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
