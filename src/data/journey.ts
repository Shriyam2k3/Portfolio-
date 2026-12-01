export interface JourneyMilestone {
  year: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: "July 2023",
    title: "Started B.Tech in Computer Science Engineering at VIT Bhopal University",
    category: "Academic Foundation",
    description:
      "Began undergraduate studies in Computer Science Engineering (July 2023 – May 2027), building core foundations in programming and computer science theory.",
    highlights: [
      "Core languages: C++, Java, Python, and SQL",
      "Foundations in OOP, DBMS, Operating Systems, and Computer Networks",
      "Data Structures & Algorithms problem-solving practice",
    ],
  },
  {
    year: "2024 – 2026",
    title: "Data Structures, Algorithms & Full Stack Training",
    category: "DSA & Web Foundations",
    description:
      "Combined consistent LeetCode practice with full-stack web development training to bridge problem solving with end-to-end application development.",
    highlights: [
      "Solved 300+ data structures and algorithms problems on LeetCode",
      "Completed Full Stack Web Development certification from Apna College",
      "Completed Advanced Soft Engineering and AI Foundation certification from MP Online Limited",
    ],
  },
  {
    year: "July 2026",
    title: "MediSync — Smart Hospital Management System",
    category: "Real-Time Full Stack",
    description:
      "Built a full-stack hospital management platform covering appointments, EMR, prescriptions, laboratory, pharmacy, and billing workflows.",
    highlights: [
      "Real-time appointment queue synchronization across dashboards using Socket.IO",
      "JWT authentication and role-based access control (RBAC) for six user roles",
      "Google Gemini API healthcare assistant and Electron.js desktop support",
    ],
  },
  {
    year: "August 2026",
    title: "Last-Mile Delivery & Logistics Platform",
    category: "Logistics & Applied AI",
    description:
      "Engineered a multi-role delivery platform supporting customer, delivery-agent, and admin workflows for shipment tracking and fleet management.",
    highlights: [
      "Automated driver assignment via Haversine distance algorithm and capacity checks",
      "Dynamic freight pricing using volumetric weight, zone rate slabs, and COD surcharges",
      "Leaflet + OSRM route planning and Groq LLaMA 3.3 AI insights",
    ],
  },
  {
    year: "October 2026",
    title: "Rent-a-Ride — Car Rental & Reservation Platform",
    category: "Next.js & Containerization",
    description:
      "Built a full-stack car rental platform with vehicle discovery, date-based reservations, and multi-role access control.",
    highlights: [
      "Server-side booking availability checks and RESTful APIs in Node.js, Express.js, and MongoDB",
      "Firebase Authentication (email/password & Google Sign-In) with customer, vendor, and admin roles",
      "Built a Docker image for the Next.js application and ran it locally in a container with port mapping for browser access",
    ],
  },
];
