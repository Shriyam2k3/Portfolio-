import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

export const metadata: Metadata = {
  title: "MediSync — Smart Hospital Management System | Shriyam Rastogi",
  description:
    "Full-stack hospital management system with Socket.IO real-time appointment queue synchronization, six-role RBAC, Gemini API, and Electron.js.",
};

export default function MediSyncPage() {
  const project = projectsData.find((p) => p.slug === "medisync");
  if (!project) notFound();

  return <ProjectDetailView project={project} />;
}

