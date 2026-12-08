"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { useHomeExperience } from "./home-experience";

const links = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "About", href: "/about", sectionId: "about" },
  { label: "Tech Stack", href: "/#tech", sectionId: "tech" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { introActive } = useHomeExperience();

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.sectionId))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = (visible?.target as HTMLElement | undefined)?.id;
        if (id) setActive(id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`floating-navbar ${introActive ? "floating-navbar-hidden" : ""}`}
      aria-hidden={introActive}
    >
      <nav className="floating-nav-inner" aria-label="Primary navigation">
        <Link href="/#home" className="wordmark" onClick={() => setOpen(false)}>
          <span className="wordmark-mark" lang="ja" aria-hidden="true">雨</span>
          <span>John Rain Nacion</span>
        </Link>

        <div className="desktop-nav">
          {links.map(({ label, href, sectionId }) => {
            const isActive =
              (pathname === "/about" && href === "/about") ||
              (pathname === "/" && sectionId === active);
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                {label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>

        <div className="mobile-nav-controls">
          <ThemeToggle />
          <button
            type="button"
            className="icon-button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`mobile-menu-icon ${open ? "mobile-menu-icon-open" : ""}`}
              aria-hidden="true"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`mobile-nav-menu ${open ? "mobile-nav-menu-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="flex flex-col">
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
