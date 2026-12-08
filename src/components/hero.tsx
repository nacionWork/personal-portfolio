"use client";

import { ArrowDownRight, GitBranch } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section id="home" className="hero-section scroll-mt-20">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="hero-copy"
      >
        <p className="availability">
          <span />
          Aspiring Software Engineer
        </p>
        <h1>
          Building thoughtful digital experiences through
          <span> practical software engineering.</span>
        </h1>
        <p className="hero-description">
          I design and develop web applications that solve practical problems
          through clean interfaces, useful functionality, and thoughtful
          engineering.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore projects
            <ArrowDownRight className="size-4" />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact me
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
        className="hero-panel"
        aria-label="Profile summary"
      >
        <div className="hero-panel-top">
          <div>
            <span className="status-dot" />
            Building with Next.js
          </div>
          <GitBranch className="size-4" />
        </div>
        <div className="code-window">
          <div className="code-line">
            <span>01</span>
            <code><b>const</b> developer = {"{"}</code>
          </div>
          <div className="code-line">
            <span>02</span>
            <code>&nbsp;&nbsp;identity: <em>&quot;Aspiring Software Engineer&quot;</em>,</code>
          </div>
          <div className="code-line">
            <span>03</span>
            <code>&nbsp;&nbsp;focus: <em>&quot;Practical web applications&quot;</em>,</code>
          </div>
          <div className="code-line">
            <span>04</span>
            <code>&nbsp;&nbsp;approach: <em>&quot;Learn, build, improve&quot;</em></code>
          </div>
          <div className="code-line">
            <span>05</span>
            <code>{"}"};</code>
          </div>
        </div>
        <div className="hero-panel-footer">
          <div>
            <span>Stack</span>
            <strong>Next.js · TypeScript · Supabase</strong>
          </div>
          <a href="https://github.com/nacionWork" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
