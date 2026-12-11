import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { HERO_CONTENT } from "@/content/institutional";

export function HeroSection() {
  return (
    <Section className="bg-light-surface pt-section-sm">
      <Container className="pb-section-sm">
        <div className="mb-gutter-xl flex items-center gap-gutter-md">
          <span
            className="inline-block h-0.5 w-8 bg-solar-amber"
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
            {HERO_CONTENT.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 items-end gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-xl lg:col-span-7">
            <Heading
              as="h1"
              className="text-balance font-sans text-[32px] font-semibold leading-[36px] tracking-[-1.1px] text-obsidian-charcoal lg:text-[68px] lg:leading-[71px] lg:tracking-[-2.72px]"
            >
              {HERO_CONTENT.headlineBefore}
              <span className="font-serif text-[32px] font-normal italic leading-[36px] tracking-[-0.6px] text-obsidian-charcoal lg:text-[68px] lg:leading-[71px] lg:tracking-[-1.36px]">
                {HERO_CONTENT.headlineHighlight}
              </span>
              {HERO_CONTENT.headlineAfter}
            </Heading>

            <p className="max-w-xl text-pretty font-sans text-[18px] leading-[28px] tracking-[-0.1px] text-subdued-graphite">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-sm">
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-gutter-md rounded-xs bg-light-primary px-gutter-lg py-gutter-md font-sans text-xs font-semibold uppercase tracking-wider text-light-on-primary transition-all hover:bg-stone-charcoal active:scale-[0.985]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <span
                  aria-hidden="true"
                  className="text-solar-amber transition-transform group-hover:translate-x-1.5"
                >
                  →
                </span>
              </Link>

              <Link
                href={HERO_CONTENT.secondaryCta.href}
                className="border-b border-obsidian-charcoal pb-gutter-xs font-sans text-xs font-semibold uppercase tracking-[0.96px] text-obsidian-charcoal transition-colors hover:border-warm-graphite hover:text-warm-graphite"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div
              data-curtain-image
              className="relative h-96 overflow-hidden rounded-md border border-light-outline bg-light-surface-container"
            >
              <Image
                src={HERO_CONTENT.imageSrc}
                alt={HERO_CONTENT.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <article className="relative z-10 mt-gutter-md rounded-md border border-light-outline bg-warm-ivory p-gutter-lg shadow-elevated lg:-mt-16 lg:mx-gutter-lg">
              <header className="mb-gutter-xs flex items-center justify-between gap-gutter-md">
                <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                  {HERO_CONTENT.kpiEyebrow}
                </span>
                <span
                  className="inline-block h-2 w-2 rounded-full bg-solar-amber"
                  aria-hidden="true"
                />
              </header>
              <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                <p className="font-sans text-[28px] font-semibold leading-[34px] tracking-[-0.6px] tabular-nums text-obsidian-charcoal">
                  {HERO_CONTENT.kpiValue}
                </p>
                <span className="font-mono text-xs font-medium tracking-[1.1px] tabular-nums text-warm-graphite">
                  {HERO_CONTENT.kpiScore}
                </span>
              </div>
            </article>
          </div>
        </div>
      </Container>

      <div className="border-y border-light-outline">
        <Container className="flex items-center justify-between gap-gutter-md py-gutter-md">
          <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-obsidian-charcoal">
            {HERO_CONTENT.curtainText}
          </span>
          <Link
            href={HERO_CONTENT.curtainCta.href}
            className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite transition-colors hover:text-obsidian-charcoal"
          >
            {HERO_CONTENT.curtainCta.label}
          </Link>
        </Container>
      </div>
    </Section>
  );
}
