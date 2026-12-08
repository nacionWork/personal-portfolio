"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type IntroPhase = "kanji" | "name" | "home";

type HomeExperienceValue = {
  phase: IntroPhase;
  introActive: boolean;
  advance: () => void;
};

const HomeExperienceContext = createContext<HomeExperienceValue | null>(null);

export function HomeExperienceProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [experience, setExperience] = useState<{ pathname: string; phase: IntroPhase }>(() => ({
    pathname,
    phase: pathname === "/" ? "kanji" : "home",
  }));

  if (experience.pathname !== pathname) {
    setExperience({
      pathname,
      phase: pathname === "/" ? "kanji" : "home",
    });
  }

  const phase = experience.pathname === pathname
    ? experience.phase
    : pathname === "/"
      ? "kanji"
      : "home";

  useEffect(() => {
    if (pathname !== "/" || phase !== "name") return;

    const timeout = window.setTimeout(() => {
      setExperience((current) =>
        current.pathname === pathname && current.phase === "name"
          ? { ...current, phase: "home" }
          : current,
      );
    }, 2400);
    return () => window.clearTimeout(timeout);
  }, [pathname, phase]);

  useEffect(() => {
    if (pathname !== "/" || phase !== "home") return;

    let touchStartY: number | null = null;
    const isMenuOpen = () =>
      document.querySelector(".mobile-nav-menu-open") !== null;
    const returnToStart = () => {
      setExperience((current) =>
        current.pathname === pathname && current.phase === "home"
          ? { ...current, phase: "kanji" }
          : current,
      );
    };
    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY < 0 && window.scrollY <= 0 && !isMenuOpen()) {
        event.preventDefault();
        returnToStart();
      }
    };
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };
    const handleTouchEnd = (event: TouchEvent) => {
      const touchEndY = event.changedTouches[0]?.clientY;
      if (
        touchStartY !== null &&
        touchEndY !== undefined &&
        touchEndY - touchStartY > 40 &&
        window.scrollY <= 0 &&
        !isMenuOpen()
      ) {
        returnToStart();
      }
      touchStartY = null;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [pathname, phase]);

  const advance = useCallback(() => {
    setExperience((current) => {
      const currentPhase =
        current.pathname === pathname
          ? current.phase
          : pathname === "/"
            ? "kanji"
            : "home";

      return {
        pathname,
        phase:
          currentPhase === "kanji"
            ? "name"
            : currentPhase === "name"
              ? "home"
              : currentPhase,
      };
    });
  }, [pathname]);

  return (
    <HomeExperienceContext.Provider
      value={{ phase, introActive: pathname === "/" && phase !== "home", advance }}
    >
      {children}
    </HomeExperienceContext.Provider>
  );
}

export function useHomeExperience() {
  const context = useContext(HomeExperienceContext);

  if (!context) {
    throw new Error("useHomeExperience must be used within HomeExperienceProvider");
  }

  return context;
}
