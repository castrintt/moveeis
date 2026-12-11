"use client";

import type { MouseEvent } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import type { NavItem } from "@/types/institutional";

interface SiteHeaderProps {
  navItems: NavItem[];
  cta: NavItem;
}

const HEADER_OFFSET = -80;

export function SiteHeader({ navItems, cta }: SiteHeaderProps) {
  const { scrollTo } = useSmoothScroll();

  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#") || href === "#") return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    e.preventDefault();
    scrollTo(target, {
      offset: HEADER_OFFSET,
      onComplete: () => {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
      },
    });
  };

  return (
    <header
      data-theme="light"
      className="sticky top-0 z-50 border-b border-light-outline bg-light-surface text-obsidian-charcoal transition-colors duration-300 data-[theme=dark]:border-warm-ivory/15 data-[theme=dark]:bg-obsidian-charcoal data-[theme=dark]:text-warm-ivory"
    >
      <Container className="flex h-20 items-center justify-between gap-gutter-lg">
        <Link
          href="#"
          className="group inline-flex items-baseline rounded-xs font-sans text-[22px] font-semibold leading-[28px] tracking-tight text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber"
          aria-label="moveeis.com — Início"
        >
          <span>mov</span>
          <span>e</span>
          <span
            className="inline-flex h-[1.05em] w-[1.05em] translate-y-[0.06em] items-center justify-center rounded-full bg-solar-amber transition-transform duration-200 group-hover:-rotate-6"
            aria-hidden="true"
          >
            <span className="inline-block -translate-y-[0.03em] -rotate-[14deg] font-sans text-[0.92em] font-extrabold leading-none text-white">
              e
            </span>
          </span>
          <span>is.com</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-gutter-xl md:flex"
        >
          <ul className="flex items-center gap-gutter-xl">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="rounded-xs font-sans text-xs font-semibold uppercase tracking-[0.96px] text-current transition-colors hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={cta.href}
          onClick={(e) => handleAnchorClick(e, cta.href)}
          className="group inline-flex items-center gap-gutter-sm rounded-xs border border-current bg-transparent px-gutter-lg py-gutter-sm font-sans text-xs font-semibold uppercase tracking-wider text-current transition-all hover:bg-obsidian-charcoal hover:text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber active:scale-[0.985] [[data-theme=dark]_&]:hover:bg-warm-ivory [[data-theme=dark]_&]:hover:text-obsidian-charcoal"
        >
          <span>{cta.label}</span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1.5"
          >
            →
          </span>
        </Link>
      </Container>
      <div
        aria-hidden="true"
        data-scroll-progress=""
        className="h-px w-full origin-left scale-x-0 bg-solar-amber"
      />
    </header>
  );
}
