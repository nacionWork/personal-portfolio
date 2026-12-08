import { ArrowUpRight, GitBranch } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./project-preview";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}>
        <ProjectPreview project={project} />
      </Link>
      <div className="project-card-body">
        <div className="project-card-meta">
          <p>{project.category}</p>
          <span>{project.slug === "atten-hut" ? "01" : project.slug === "fixroute" ? "02" : "03"}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-list" aria-label={`${project.name} technology stack`}>
          {project.stack.slice(0, 5).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-links">
          <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
            View live
            <ArrowUpRight className="size-4" />
          </a>
          <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
            <GitBranch className="size-4" />
            Repository
          </a>
          <Link className="text-link project-case-link" href={`/projects/${project.slug}`}>
            Case study
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
