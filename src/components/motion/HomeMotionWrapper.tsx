"use client";

import { useRef, type ReactNode } from "react";
import { useSectionChoreography } from "./useSectionChoreography";

export function HomeMotionWrapper({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  useSectionChoreography(containerRef);

  return (
    <div ref={containerRef} className="flex min-h-screen flex-col">
      {children}
    </div>
  );
}
