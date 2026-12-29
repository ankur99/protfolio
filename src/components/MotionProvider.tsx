"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { CustomCursor } from "./CustomCursor";

interface ScrollContextValue {
  scrollTo: (target: string | number) => void;
  pause: () => void;
  resume: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: (target) => {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  },
  pause: () => {},
  resume: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (typeof target === "number") {
        lenis.scrollTo(target, { duration: 1.0 });
      } else if (target === "#top") {
        lenis.scrollTo(0, { duration: 1.05 });
      } else {
        const el = document.querySelector(target);
        if (el instanceof HTMLElement) {
          lenis.scrollTo(el, { offset: -56, duration: 0.95 });
        }
      }
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (target === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={{ scrollTo, pause, resume }}>
        {children}
        <CustomCursor />
      </ScrollContext.Provider>
    </MotionConfig>
  );
}
