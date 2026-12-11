export interface NavItem {
  label: string;
  href: string;
}

export interface MethodChapter {
  id: string;
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ResultMetric {
  id: string;
  eyebrow: string;
  badge?: string;
  value: string;
  description: string;
  showArrow?: boolean;
}

export interface FeaturedCase {
  eyebrow: string;
  title: string;
  description: string;
  footerLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FurnitureCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  isDefaultActive?: boolean;
}

export interface DiagnosticPath {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  variant: "primary" | "secondary";
}
