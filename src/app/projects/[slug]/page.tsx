import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectPreview } from "@/components/project-preview";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} | Project Case Study`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="container-shell case-study">
        <Reveal>
          <Link href="/#projects" className="back-link">
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <header className="case-header">
            <div>
              <p className="eyebrow">{project.category}</p>
              <h1>{project.name}</h1>
              <p>{project.summary}</p>
            </div>
            <div className="case-actions">
              <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live application
                <ArrowUpRight className="size-4" />
              </a>
              {project.githubUrl ? (
                <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                  <GitBranch className="size-4" />
                  Repository
                </a>
              ) : null}
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.12}>
          <ProjectPreview project={project} />
        </Reveal>

        <Reveal delay={0.18}>
          <div className="case-grid">
            <section>
              <p className="eyebrow">Overview</p>
              <h2>Project overview</h2>
              <p>{project.description}</p>
            </section>
            <section>
              <p className="eyebrow">Opportunity</p>
              <h2>Problem</h2>
              <p>{project.problem}</p>
            </section>
            <section>
              <p className="eyebrow">Audience</p>
              <h2>Target users</h2>
              <p>{project.users}</p>
            </section>
            <section>
              <p className="eyebrow">Approach</p>
              <h2>Development approach</h2>
              <p>{project.approach}</p>
            </section>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <section className="case-section">
            <p className="eyebrow">Capabilities</p>
            <h2>Main features</h2>
            <div className="feature-grid">
              {project.features.map((feature) => (
                <div key={feature}>
                  <span />
                  <p>{feature}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.3}>
          <section className="case-section">
            <p className="eyebrow">Technology</p>
            <h2>Verified project stack</h2>
            <div className="tag-list case-tags">
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
          </section>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
