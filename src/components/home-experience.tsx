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
