"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollOptions {
  offset?: number;
  immediate?: boolean;
  onComplete?: () => void;
}

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | HTMLElement | number,
    options?: SmoothScrollOptions
  ) => void;
  isReducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  isReducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    const cleanup = () => {
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
        tickerFn = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    const init = () => {
      if (mediaQuery.matches) {
        cleanup();
        return;
      }

      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    };

    init();

    const handleChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
      if (e.matches) {
        cleanup();
      } else {
        init();
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      cleanup();
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, options?: SmoothScrollOptions) => {
      const reduced =
        isReducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !lenisRef.current) {
        if (typeof target === "string") {
          const el = document.querySelector(target);
          if (el) {
            el.scrollIntoView({ behavior: "auto", block: "start" });
          }
        } else if (target instanceof HTMLElement) {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        } else if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: "auto" });
        }
        options?.onComplete?.();
        return;
      }

      lenisRef.current.scrollTo(target, {
        offset: options?.offset ?? 0,
        immediate: options?.immediate ?? false,
        onComplete: options?.onComplete,
      });
    },
    [isReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, isReducedMotion }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
