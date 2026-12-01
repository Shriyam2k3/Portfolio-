export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  featured: boolean;
  shortDescription: string;
  githubUrl: string;
  liveUrl: string;
  technologies: string[];
  bannerGradient: string;
  accentColor: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: ProjectFeature[];
  technicalChallenges: {
    challenge: string;
    solution: string;
  }[];
  engineeringDecisions: {
    decision: string;
    rationale: string;
  }[];
  architecturePoints: string[];
}

export const projectsData: ProjectData[] = [
  {
    id: "last-mile-delivery",
    slug: "last-mile-delivery",
    title: "Last-Mile Delivery & Logistics Platform",
    subtitle: "Multi-Role Shipment Tracking, Auto-Dispatch & Freight Pricing",
    period: "August 2026",
    featured: true,
    shortDescription:
      "Multi-role logistics platform supporting customer, delivery-agent, and admin workflows with automated driver assignment using Haversine distance and capacity checks, plus freight pricing based on volumetric weight, delivery zone, and COD surcharges.",
    githubUrl: "https://github.com/Shriyam2k3/Last-Mile-Delivery-",
    liveUrl: "https://last-mile-delivery-orcin.vercel.app/",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Leaflet",
      "OSRM",
      "JWT",
      "Groq AI",
    ],
    bannerGradient: "from-amber-600/20 via-orange-950/10 to-charcoal",
    accentColor: "#F59E0B",
    overview:
      "A full-stack last-mile delivery and fleet management platform built with React.js, Node.js, Express.js, and MongoDB. It supports dedicated customer, delivery-agent, and admin workflows for shipment creation, automated courier dispatch, dynamic freight calculation, and route visualization.",
    problemStatement:
      "Manual courier dispatch and static shipping rates often lead to inefficient driver matching, inaccurate cost estimates for bulky packages, and delivery failures caused by poorly formatted addresses.",
    solution:
      "Implemented an automated dispatch engine using the Haversine distance formula and vehicle capacity checks, a configurable pricing engine combining volumetric weight, zone rate slabs, and COD surcharges, Leaflet + OSRM route planning, and Groq LLaMA 3.3 assistance for ETA estimation, risk assessment, and address correction.",
    keyFeatures: [
      {
        title: "Automated Driver Assignment (Haversine + Capacity)",
        description:
          "Matches shipments with the nearest available delivery agent using the Haversine distance algorithm alongside capacity-based availability checks.",
      },
      {
        title: "Dynamic Freight-Pricing Engine",
        description:
          "Calculates shipping charges using volumetric weight, zone-based rate slabs, and cash-on-delivery (COD) surcharges.",
      },
      {
        title: "Multi-Role Workflows (Customer, Agent, Admin)",
        description:
          "JWT-protected portals for customers creating and tracking shipments, delivery agents managing assigned drops, and admins overseeing fleet operations.",
      },
      {
        title: "Route Planning with Leaflet & OSRM",
        description:
          "Interactive map interface plotting road routes via Open Source Routing Machine (OSRM) and Leaflet.",
      },
      {
        title: "Groq LLaMA 3.3 AI Assistance",
        description:
          "Integrated Groq AI for ETA estimation, delivery-risk assessment, and automated address parsing and correction.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Selecting Drivers Without Exceeding Vehicle Capacity",
        solution:
          "Combined Haversine great-circle distance ranking with capacity-based availability checks so orders are only assigned to nearby agents who can accommodate the shipment.",
      },
      {
        challenge: "Handling Inconsistent Delivery Addresses and Variable Parcel Sizes",
        solution:
          "Paired a volumetric-weight and zone-slab pricing calculator with Groq LLaMA 3.3 address formatting to normalize user-entered locations before routing.",
      },
    ],
    engineeringDecisions: [
      {
        decision: "Haversine Filtering Paired with OSRM Routing",
        rationale:
          "Using Haversine distance to match candidate drivers quickly in the backend keeps assignment lightweight while OSRM provides accurate road routes on the map.",
      },
      {
        decision: "JWT-Enforced Role Separation",
        rationale:
          "Structured Express middleware around JWT claims to keep customer, delivery-agent, and admin endpoints strictly separated.",
      },
    ],
    architecturePoints: [
      "Frontend: React.js single-page application with Leaflet interactive maps",
      "Backend: Node.js and Express.js REST API with JWT authentication and role checks",
      "Database: MongoDB storing orders, users, agents, zones, and rate cards",
      "Routing: OSRM route planning integrated with Leaflet map views",
      "AI Integration: Groq LLaMA 3.3 for ETA estimation, delivery-risk assessment, and address correction",
    ],
  },
  {
    id: "rent-a-ride",
    slug: "rent-a-ride",
    title: "Rent-a-Ride",
    subtitle: "Full-Stack Car Rental & Reservation Platform",
    period: "October 2026",
    featured: true,
    shortDescription:
      "Full-stack car rental platform supporting vehicle discovery, date-based reservations, server-side booking availability checks, and role-based access for customers, vendors, and administrators.",
    githubUrl: "https://github.com/Shriyam2k3/Rent-a-Ride",
    liveUrl: "https://rent-a-ride-nu.vercel.app/",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Authentication",
      "Docker",
    ],
    bannerGradient: "from-blue-600/20 via-blue-900/10 to-charcoal",
    accentColor: "#2F6BFF",
    overview:
      "A full-stack car rental web application built with Next.js, Node.js, Express.js, MongoDB, and Firebase Authentication. It supports vehicle discovery, advanced filtering, date-based reservations, booking management, and role-based authorization across customer, vendor, and administrator workflows.",
    problemStatement:
      "Car rental workflows require reliable date-range availability checking so vehicles are never double-booked, alongside clear separation of permissions between customers, vehicle vendors, and platform administrators.",
    solution:
      "Built RESTful APIs with Node.js, Express.js, and MongoDB for vehicle management, server-side booking availability validation, and reservation-status tracking, paired with Firebase Authentication and server-side role authorization.",
    keyFeatures: [
      {
        title: "Vehicle Discovery & Advanced Filtering",
        description:
          "Browse and filter available rental vehicles by specifications, pricing, and availability.",
      },
      {
        title: "Date-Based Reservations & Availability Validation",
        description:
          "Server-side booking availability checks validate requested rental dates before confirming reservations to prevent overlapping bookings.",
      },
      {
        title: "Firebase Authentication & Google Sign-In",
        description:
          "Email/password authentication and Google Sign-In securing application routes and user sessions.",
      },
      {
        title: "Role-Based Access (Customers, Vendors, Admins)",
        description:
          "Server-side permission validation separating customer reservations, vendor listings, and administrator controls.",
      },
      {
        title: "RESTful APIs for Fleet & Booking Management",
        description:
          "Node.js, Express.js, and MongoDB endpoints handling vehicle records, booking availability validation, and reservation-status tracking.",
      },
      {
        title: "Local Docker Containerization",
        description:
          "Built a Docker image for the Next.js application and ran it locally in a container with port mapping for browser access.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Validating Overlapping Reservation Dates",
        solution:
          "Implemented server-side booking availability checks against existing reservation intervals in MongoDB before creating or updating bookings.",
      },
      {
        challenge: "Enforcing Permissions Across Three User Roles",
        solution:
          "Added server-side permission validation tied to authenticated user roles so customer, vendor, and admin actions are verified on every protected API request.",
      },
    ],
    engineeringDecisions: [
      {
        decision: "Firebase Authentication with Server-Side Role Validation",
        rationale:
          "Combined Firebase email/password and Google Sign-In for user authentication with server-side role checks in MongoDB for customers, vendors, and admins.",
      },
      {
        decision: "Containerizing the Next.js Application Locally",
        rationale:
          "Built a Docker image for the Next.js application and ran it locally in a container with port mapping for browser access to verify reproducible local runs.",
      },
    ],
    architecturePoints: [
      "Frontend: Next.js application for vehicle discovery, filtering, and reservation workflows",
      "Authentication: Firebase Authentication supporting email/password and Google Sign-In",
      "Backend APIs: Node.js and Express.js RESTful APIs for vehicles, availability checks, and booking status",
      "Database: MongoDB storing vehicles, user roles, and reservation records",
      "Containerization: Built a Docker image for the Next.js application and ran it locally in a container with port mapping for browser access",
    ],
  },
  {
    id: "medisync",
    slug: "medisync",
    title: "MediSync — Smart Hospital Management System",
    subtitle: "Real-Time Hospital Workflows & Six-Role Access Control",
    period: "July 2026",
    featured: true,
    shortDescription:
      "Full-stack hospital management system supporting appointments, electronic medical records, prescriptions, pharmacy, laboratory, and billing with real-time Socket.IO queue updates and access control for six user roles.",
    githubUrl: "https://github.com/Shriyam2k3/Smart-Hospital-Management-System",
    liveUrl: "https://smart-hospital-management-system-ochre.vercel.app/",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "JWT",
      "Gemini API",
      "Electron.js",
    ],
    bannerGradient: "from-emerald-600/20 via-teal-950/10 to-charcoal",
    accentColor: "#10B981",
    overview:
      "A full-stack hospital management system supporting appointments, electronic medical records (EMR), prescriptions, laboratory, pharmacy, and billing workflows. Built with React.js, Node.js, Express.js, MongoDB, Socket.IO, JWT, Google Gemini API, and Electron.js.",
    problemStatement:
      "Hospital departments—reception, doctors, pharmacy, laboratory, and billing—often rely on disconnected tools and manual page refreshes, causing queue delays and fragmented patient data.",
    solution:
      "Built a unified MERN application with JWT-based role access control across six hospital roles, real-time Socket.IO appointment queue synchronization across connected dashboards, Google Gemini API healthcare assistance, and Electron.js desktop support.",
    keyFeatures: [
      {
        title: "Six-Role Access Control (RBAC)",
        description:
          "JWT-based authentication and role-based access control enforcing resource permissions across six user roles: Admin, Doctor, Patient, Receptionist, Pharmacist, and Lab Technician.",
      },
      {
        title: "Real-Time Appointment Queue Sync (Socket.IO)",
        description:
          "Synchronizes appointment queue updates instantaneously across connected dashboards without manual refreshes.",
      },
      {
        title: "Electronic Medical Records & Prescriptions",
        description:
          "Supports structured EMR workflows, clinical notes, and digital prescriptions linked to patient visits.",
      },
      {
        title: "Pharmacy, Laboratory & Billing Workflows",
        description:
          "Connects lab test tracking, pharmacy dispensing, and billing workflows within a single application.",
      },
      {
        title: "Google Gemini AI Healthcare Assistant",
        description:
          "Integrated Google Gemini API for AI-assisted healthcare interactions within the portal.",
      },
      {
        title: "Desktop Application Support (Electron.js)",
        description:
          "Packaged with Electron.js support to run as a desktop application alongside web access.",
      },
    ],
    technicalChallenges: [
      {
        challenge: "Keeping Appointment Queues Synchronized Across Dashboards",
        solution:
          "Integrated Socket.IO event broadcasts whenever appointment statuses change so connected doctor, receptionist, and patient views update without manual refreshes.",
      },
      {
        challenge: "Enforcing Strict Boundaries Across Six User Roles",
        solution:
          "Implemented JWT verification and role-based access control middleware to restrict protected routes and clinical records to authorized roles.",
      },
    ],
    engineeringDecisions: [
      {
        decision: "WebSockets via Socket.IO for Queue Synchronization",
        rationale:
          "Avoids polling overhead and provides immediate queue updates across multiple open clinical dashboards.",
      },
      {
        decision: "Modular RBAC Across Six Roles",
        rationale:
          "Centralized JWT and role middleware keeps appointment, EMR, pharmacy, lab, and billing endpoints cleanly isolated by role.",
      },
    ],
    architecturePoints: [
      "Frontend: React.js web interface with Electron.js desktop application support",
      "Real-Time Layer: Socket.IO synchronizing appointment queues across connected dashboards",
      "Backend API: Node.js and Express.js with JWT authentication and six-role RBAC",
      "Database: MongoDB storing users, appointments, EMR, prescriptions, lab tests, pharmacy, and billing data",
      "AI Integration: Google Gemini API for AI-assisted healthcare interactions",
    ],
  },
];
