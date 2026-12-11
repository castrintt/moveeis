import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Section({
  id,
  children,
  className = "",
  ariaLabel,
}: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={className}>
      {children}
    </section>
  );
}
