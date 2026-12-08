"use client";

import { useEffect, useRef } from "react";
import { useHomeExperience } from "./home-experience";

export function HomeIntro() {
  const { phase, introActive, advance } = useHomeExperience();
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!introActive) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) {
        event.preventDefault();
        advance();
      }
    };

    document.body.classList.add("intro-active");
    document.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      document.body.classList.remove("intro-active");
      document.removeEventListener("wheel", handleWheel);
    };
  }, [advance, introActive]);

  if (!introActive) return null;

  return (
    <div
      className={`home-intro home-intro-phase-${phase}`}
      onTouchStart={(event) => {
        touchStartY.current = event.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(event) => {
        const touchEndY = event.changedTouches[0]?.clientY;
        if (
          touchStartY.current !== null &&
          touchEndY !== undefined &&
          touchStartY.current - touchEndY > 40
        ) {
          advance();
        }
        touchStartY.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "PageDown") {
          event.preventDefault();
          advance();
        }
      }}
    >
      <div className="home-intro-content" aria-live="polite">
        <button
          type="button"
          className="home-intro-trigger"
          onClick={advance}
          aria-label={
            phase === "kanji"
              ? "Reveal John Rain Nacion"
              : "Enter John Rain Nacion's portfolio"
          }
        >
          {phase === "kanji" ? (
            <span lang="ja">雨</span>
          ) : (
            <span className="home-intro-name">John Rain Nacion</span>
          )}
        </button>
      </div>
      <p className="home-intro-hint">
        {phase === "kanji" ? "Tap or scroll to continue" : "Welcome"}
      </p>
    </div>
  );
}
