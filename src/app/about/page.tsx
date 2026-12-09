import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  BrainCircuit,
  Camera,
  GitBranch,
  Mail,
  MessageCircle,
  Target,
} from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About | John Rain Nacion",
  description:
    "Learn about John Rain Nacion's skills, achievements, learning goals, and find contact and social links.",
};

const skills = [
  "Analysis",
  "AI development",
  "Computer hardware repair",
  "Patience",
  "Conversation and communication",
];

const achievements = [
  "Earned the TESDA NC II certification in Computer Systems Servicing (CSS).",
  "Completed more than 10 courses on DataCamp.",
  "Attended seminars on cybersecurity, the business side of software development, and related topics.",
];

const learningGoals = [
  "Become a people-centered software developer, bringing practical functionality and technology together.",
  "Develop a system for my home using what I have learned in school and through experience.",
  "Continue gaining experience to prepare for future opportunities.",
];

const contacts = [
  {
    label: "Email",
    value: "nacionjohnrain2024work@gmail.com",
    href: "mailto:nacionjohnrain2024work@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/amedesu",
    href: "https://www.linkedin.com/in/amedesu",
    icon: BriefcaseBusiness,
    external: true,
  },
  {
    label: "Instagram",
    value: "@i.am.amedesu",
    href: "https://www.instagram.com/i.am.amedesu/",
    icon: Camera,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/nacionWork",
    href: "https://github.com/nacionWork",
    icon: GitBranch,
    external: true,
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container-shell about-page">
        <Link href="/#home" className="back-link">
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <Reveal>
          <header className="about-page-header">
            <p className="eyebrow">A little about me</p>
            <h1>John Rain Nacion</h1>
            <p className="about-role">Aspiring Software Engineer</p>
            <p className="about-intro">
              I build practical web applications with thoughtful interfaces and
              maintainable software. I enjoy learning through real projects,
              breaking down problems, and improving the result step by step.
            </p>
          </header>
        </Reveal>

        <div className="about-highlights-grid">
          <Reveal>
            <section className="about-detail-card about-highlight-card">
              <div className="about-highlight-heading">
                <span className="skill-icon">
                  <BrainCircuit className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">My skills</p>
              </div>
              <h2>How I contribute</h2>
              <div className="tag-list about-skill-tags" aria-label="Skills">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <section className="about-detail-card about-highlight-card">
              <div className="about-highlight-heading">
                <span className="skill-icon">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">My achievements</p>
              </div>
              <h2>Learning in practice</h2>
              <ul className="about-point-list">
                {achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.16}>
            <section className="about-detail-card about-highlight-card">
              <div className="about-highlight-heading">
                <span className="skill-icon">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">My learning goals</p>
              </div>
              <h2>What I&apos;m working toward</h2>
              <ol className="about-goal-list">
                {learningGoals.map((goal, index) => (
                  <li key={goal}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{goal}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        </div>

        <div className="about-page-grid">
          <Reveal>
            <section className="about-detail-card">
              <p className="eyebrow">What I value</p>
              <h2>Useful software, built with care.</h2>
              <p>
                My portfolio brings together four applications: Atten-Hut!,
                FixRoute, ExpiryWatch, and Kit Maker IRL. Each explores a
                different practical problem, from academic organization and
                repair scheduling to inventory monitoring and everyday
                preparation.
              </p>
              <p>
                I focus on clear user experiences, reliable application logic,
                and code that is easier to understand, test, and maintain.
                Building and refining these projects is how I continue to grow
                as an engineer.
              </p>
              <Link className="text-link" href="/#projects">
                Explore my projects
                <ArrowUpRight className="size-4" />
              </Link>
            </section>
          </Reveal>

          <Reveal delay={0.1}>
            <section className="about-detail-card contact-details">
              <p className="eyebrow">Get in touch</p>
              <h2>Find me online</h2>
              <div className="contact-list">
                {contacts.map(({ label, value, href, icon: Icon, external }) => (
                  <a
                    className="contact-item"
                    href={href}
                    key={label}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    <span className="contact-item-icon">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="contact-item-copy">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </span>
                    <ArrowUpRight className="contact-item-arrow size-4" aria-hidden="true" />
                  </a>
                ))}
                <div className="contact-item discord-contact">
                  <span className="contact-item-icon">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </span>
                  <span className="contact-item-copy">
                    <strong>Discord</strong>
                    <span>amenoshigotodesu</span>
                  </span>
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
