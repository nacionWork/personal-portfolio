import { ArrowUp, GitBranch } from "lucide-react";

export function Footer() {
  const year = process.env.BUILD_YEAR ?? "2026";

  return (
    <footer className="footer">
      <div className="container-shell footer-inner">
        <div>
          <a href="#home" className="wordmark">
            <span className="wordmark-mark">n</span>
            <span>nacionWork</span>
          </a>
          <p>Building practical software, one useful project at a time.</p>
        </div>
        <div className="footer-links">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#tech">Tech Stack</a>
          <a href="https://github.com/nacionWork" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GitBranch className="size-4" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {year} nacionWork</span>
          <a className="back-to-top" href="#home">
            Back to top
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
