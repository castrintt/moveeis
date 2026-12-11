import type { ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps {
  as?: HeadingLevel;
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Heading({
  as: Tag = "h2",
  children,
  className = "",
  id,
}: HeadingProps) {
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}
