import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HomeMotionWrapper } from "@/components/motion/HomeMotionWrapper";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { DiagnosticSection } from "@/components/sections/DiagnosticSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MethodSection } from "@/components/sections/MethodSection";
import { PoloUbaSection } from "@/components/sections/PoloUbaSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import {
  HEADER_CTA,
  HEADER_NAV_ITEMS,
  METHOD_CONTENT,
} from "@/content/institutional";

export default function HomePage() {
  return (
    <HomeMotionWrapper>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xs focus:bg-obsidian-charcoal focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-warm-ivory focus:outline-none focus:ring-2 focus:ring-solar-amber"
      >
        Pular para o conteúdo principal
      </a>

      <SiteHeader navItems={HEADER_NAV_ITEMS} cta={HEADER_CTA} />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex-1 bg-light-surface outline-none"
      >
        <HeroSection />
        <MethodSection
          eyebrow={METHOD_CONTENT.eyebrow}
          headlineBefore={METHOD_CONTENT.headlineBefore}
          headlineHighlight={METHOD_CONTENT.headlineHighlight}
          headlineAfter={METHOD_CONTENT.headlineAfter}
          subtitle={METHOD_CONTENT.subtitle}
          previewSubtitle={METHOD_CONTENT.previewSubtitle}
          imageSrc={METHOD_CONTENT.imageSrc}
          imageAlt={METHOD_CONTENT.imageAlt}
          chapters={METHOD_CONTENT.chapters}
        />
        <ResultsSection />
        <CategoriesSection />
        <PoloUbaSection />
        <DiagnosticSection />
      </main>

      <SiteFooter />
    </HomeMotionWrapper>
  );
}
