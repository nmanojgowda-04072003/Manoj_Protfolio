import type { Metadata } from "next";
import { ProjectList } from "@/components/projects/project-list";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({ title: "Projects", path: "/projects", description: "Selected product and engineering projects by Manoj Gowda N." });

export default function ProjectsPage() {
  return (
    <main id="main-content" className="page container">
      <header className="page-intro">
        <p className="eyebrow">Projects</p>
        <h1 className="h1">Things I’ve built.</h1>
        <p className="lead">Open a live preview in place, or visit the site directly.</p>
      </header>
      <ProjectList />
    </main>
  );
}
