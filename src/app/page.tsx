import {
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  GitBranch,
  Palette,
  ServerCog,
  TerminalSquare,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Footer } from "@/components/footer";
import { projects } from "@/data/projects";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { HomeIntro } from "@/components/home-intro";

export default function Home() {
  return (
    <>
      <HomeIntro />
      <Navbar />
      <main className="home-page-main">
        <div className="container-shell">
          <Hero />

          <Reveal>
          <section id="projects" className="section scroll-mt-24">
            <SectionHeading
              eyebrow="Featured work"
              title="Projects built for real problems"
              description="Four complete applications spanning student productivity, repair scheduling, inventory management, and personal organization."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </section>
          </Reveal>

          <Reveal>
          <section id="about" className="section scroll-mt-24">
            <div className="about-grid">
              <div>
                <SectionHeading
                  eyebrow="About me"
                  title="A builder focused on useful, maintainable software."
                />
              </div>
              <div className="about-copy">
                <p>
                  I am an aspiring Software Engineer interested in building practical
                  web applications that people can understand and use with confidence.
                </p>
                <p>
                  My work is shaped by learning through real projects: translating a
                  problem into clear interfaces, organizing maintainable code, checking
                  behavior, and improving the result through testing and iteration.
                </p>
                <div className="about-principles">
                  <span>Practical problem-solving</span>
                  <span>Continuous improvement</span>
                  <span>Maintainable code</span>
                </div>
                <Link className="text-link about-more-link" href="/about">
                  More about me
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </section>
          </Reveal>

          <Reveal>
          <section id="tech" className="section scroll-mt-24">
            <SectionHeading
              eyebrow="Technical toolkit"
              title="Technologies used across my projects"
            />
            <div className="skill-grid">
              <article className="skill-card">
                <div className="skill-icon"><Palette className="size-5" /></div>
                <h3>Frontend</h3>
                <div className="tag-list">
                  <span>React</span><span>Next.js</span><span>TypeScript</span>
                  <span>JavaScript</span><span>Tailwind CSS</span><span>HTML</span><span>CSS</span>
                </div>
              </article>
              <article className="skill-card">
                <div className="skill-icon"><ServerCog className="size-5" /></div>
                <h3>Backend &amp; Data</h3>
                <div className="tag-list">
                  <span>Supabase</span><span>Postgres</span><span>Row Level Security</span><span>Zod</span>
                </div>
              </article>
              <article className="skill-card">
                <div className="skill-icon"><TerminalSquare className="size-5" /></div>
                <h3>Tools &amp; Workflow</h3>
                <div className="tag-list">
                  <span>Git</span><span>GitHub</span><span>VS Code</span><span>Vercel</span><span>Vitest</span>
                </div>
              </article>
              <article className="skill-card">
                <div className="skill-icon"><Boxes className="size-5" /></div>
                <h3>UI Foundations</h3>
                <div className="tag-list">
                  <span>shadcn/ui</span><span>Radix</span><span>Lucide</span><span>Responsive Design</span>
                </div>
              </article>
            </div>
          </section>
          </Reveal>

          <Reveal>
          <section className="section workflow-section">
            <SectionHeading
              eyebrow="Development philosophy"
              title="A clear, iterative approach"
              description="A practical workflow I use and continue to refine."
            />
            <div className="workflow-grid">
              {[
                ["01", "Understand", "Clarify the problem and who it serves."],
                ["02", "Plan", "Break the work into focused, maintainable pieces."],
                ["03", "Design", "Create clear interfaces and interaction paths."],
                ["04", "Develop", "Build typed components and reliable application logic."],
                ["05", "Test", "Check behavior, edge cases, and accessibility basics."],
                ["06", "Deploy", "Release, review, and continue improving."],
              ].map(([number, title, text]) => (
                <article key={number} className="workflow-item">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
          </Reveal>

          <Reveal>
          <section id="contact" className="section scroll-mt-24">
            <div className="contact-panel">
              <div>
                <p className="eyebrow">Contact</p>
                <h2>Let&apos;s connect and build something useful.</h2>
              </div>
              <div className="contact-actions">
                <p>
                  For project discussions, collaboration, or opportunities, email
                  me, connect on LinkedIn, or find me on GitHub.
                </p>
                <div className="contact-button-row">
                  <a className="button button-primary" href="mailto:nacionjohnrain2024work@gmail.com">
                    Email me
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a className="button button-secondary" href="https://www.linkedin.com/in/amedesu" target="_blank" rel="noreferrer">
                    <BriefcaseBusiness className="size-4" />
                    LinkedIn
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a className="button button-secondary" href="https://github.com/nacionWork" target="_blank" rel="noreferrer">
                    <GitBranch className="size-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
