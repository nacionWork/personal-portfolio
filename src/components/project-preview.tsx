import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectPreview({ project }: { project: Project }) {
  if (project.screenshot) {
    return (
      <div className="project-preview project-preview-image">
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt ?? `${project.name} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  const isTeal = project.accent === "teal";
  return (
    <div className={`project-preview project-preview-${project.accent}`}>
      <div className="preview-window">
        <div className="preview-window-bar">
          <span />
          <span />
          <span />
          <div className="preview-window-address" />
        </div>
        <div className="preview-content">
          <div className="preview-sidebar">
            <div className="preview-logo" />
            <div className="preview-nav active" />
            <div className="preview-nav" />
            <div className="preview-nav" />
          </div>
          <div className="preview-main">
            <div className="preview-title">
              <span />
              <span />
            </div>
            <div className="preview-cards">
              <div className="preview-card">
                <span className="preview-card-icon" />
                <span className="preview-line preview-line-short" />
              </div>
              <div className="preview-card">
                <span className="preview-card-icon" />
                <span className="preview-line preview-line-short" />
              </div>
              <div className="preview-card">
                <span className="preview-card-icon" />
                <span className="preview-line preview-line-short" />
              </div>
            </div>
            <div className="preview-panel">
              <div className="preview-line" />
              <div className="preview-line preview-line-medium" />
              {isTeal ? (
                <>
                  <div className="preview-row" />
                  <div className="preview-row" />
                </>
              ) : (
                <div className="preview-chart">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
