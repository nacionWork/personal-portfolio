import { ArrowUp, GitBranch } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = process.env.BUILD_YEAR ?? "2026";

  return (
    <footer className="footer">
      <div className="container-shell footer-inner">
        <div>
          <Link href="/#home" className="wordmark">
            <span className="wordmark-mark" lang="ja" aria-hidden="true">雨</span>
            <span>John Rain Nacion</span>
          </Link>
          <p>Building practical software, one useful project at a time.</p>
        </div>
        <div className="footer-links">
          <Link href="/#projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/#tech">Tech Stack</Link>
          <a href="https://github.com/nacionWork" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GitBranch className="size-4" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {year} John Rain Nacion</span>
          <Link className="back-to-top" href="/#home">
            Back to top
            <ArrowUp className="size-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
