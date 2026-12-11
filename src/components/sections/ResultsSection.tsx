import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { RESULTS_CONTENT } from "@/content/institutional";

export function ResultsSection() {
  const [firstMetric, secondMetric] = RESULTS_CONTENT.topMetrics;
  const { featuredCase, governanceMetric } = RESULTS_CONTENT;

  return (
    <Section
      id="resultados"
      className="border-b border-light-outline bg-light-surface py-section-lg"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-gutter-xl border-b border-light-outline pb-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="mb-gutter-md block font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
              {RESULTS_CONTENT.eyebrow}
            </span>
            <Heading
              as="h2"
              className="text-balance font-sans text-[30px] font-semibold leading-[34px] tracking-[-0.9px] text-obsidian-charcoal lg:text-[56px] lg:leading-[60px] lg:tracking-[-2.24px]"
            >
              {RESULTS_CONTENT.headlineBefore}
              <span className="font-serif text-[32px] font-normal italic leading-[36px] tracking-[-0.6px] lg:text-[68px] lg:leading-[71px] lg:tracking-[-1.36px]">
                {RESULTS_CONTENT.headlineHighlight}
              </span>
            </Heading>
          </div>
        </div>

        <div className="grid grid-cols-1 border-b border-light-outline lg:grid-cols-2">
          {firstMetric && (
            <div className="group flex flex-col justify-between gap-gutter-lg border-b border-light-outline py-gutter-xl lg:border-b-0 lg:border-r lg:pr-gutter-xl">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                  {firstMetric.eyebrow}
                </span>
                <span className="inline-flex items-center gap-gutter-xs font-mono text-xs font-medium tracking-[1.1px] text-obsidian-charcoal">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-solar-amber"
                    aria-hidden="true"
                  />
                  <span>{firstMetric.badge}</span>
                </span>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <p
                  data-kpi-counter=""
                  data-kpi-target={177}
                  data-kpi-prefix="+"
                  data-kpi-suffix="%"
                  data-kpi-decimals={0}
                  className="font-sans text-[32px] font-semibold leading-[36px] tracking-[-1px] tabular-nums text-obsidian-charcoal lg:text-[72px] lg:leading-[74px] lg:tracking-[-2.88px]"
                >
                  {firstMetric.value}
                </p>
                <span
                  aria-hidden="true"
                  data-kpi-arrow=""
                  className="font-sans text-[40px] font-semibold leading-[44px] tracking-[-1.2px] text-solar-amber transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </div>
              <p className="max-w-md text-pretty font-sans text-[15px] leading-[24px] text-subdued-graphite">
                {firstMetric.description}
              </p>
            </div>
          )}

          {secondMetric && (
            <div className="group flex flex-col justify-between gap-gutter-lg py-gutter-xl lg:pl-gutter-xl">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                  {secondMetric.eyebrow}
                </span>
                <span className="font-mono text-xs font-medium tracking-[1.1px] text-warm-graphite">
                  {secondMetric.badge}
                </span>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <p
                  data-kpi-counter=""
                  data-kpi-target={89.62}
                  data-kpi-prefix="+"
                  data-kpi-suffix="%"
                  data-kpi-decimals={2}
                  className="font-sans text-[32px] font-semibold leading-[36px] tracking-[-1px] tabular-nums text-obsidian-charcoal lg:text-[72px] lg:leading-[74px] lg:tracking-[-2.88px]"
                >
                  {secondMetric.value}
                </p>
                <span
                  aria-hidden="true"
                  data-kpi-arrow=""
                  className="font-sans text-[40px] font-semibold leading-[44px] tracking-[-1.2px] text-solar-amber transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </div>
              <p className="max-w-md text-pretty font-sans text-[15px] leading-[24px] text-subdued-graphite">
                {secondMetric.description}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-light-outline py-gutter-xl lg:col-span-8 lg:border-b-0 lg:border-r lg:pr-gutter-xl">
            <article className="grid grid-cols-1 overflow-hidden rounded-md border border-light-outline bg-light-surface-container md:grid-cols-12">
              <div
                data-curtain-image
                className="relative min-h-64 overflow-hidden md:col-span-5"
              >
                <Image
                  src={featuredCase.imageSrc}
                  alt={featuredCase.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-gutter-lg p-gutter-xl md:col-span-7">
                <header className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                    {featuredCase.eyebrow}
                  </span>
                  <Heading
                    as="h3"
                    className="font-sans text-[22px] font-semibold leading-[28px] tracking-[-0.4px] text-obsidian-charcoal"
                  >
                    {featuredCase.title}
                  </Heading>
                </header>
                <p className="text-pretty font-sans text-[15px] leading-[24px] text-subdued-graphite">
                  {featuredCase.description}
                </p>
                <footer className="flex items-center justify-between border-t border-light-outline pt-gutter-md">
                  <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-obsidian-charcoal">
                    {featuredCase.footerLabel}
                  </span>
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full bg-solar-amber"
                    aria-hidden="true"
                  />
                </footer>
              </div>
            </article>
          </div>

          <div className="flex flex-col justify-between gap-gutter-lg py-gutter-xl lg:col-span-4 lg:pl-gutter-xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
              {governanceMetric.eyebrow}
            </span>
            <p
              data-kpi-counter=""
              data-kpi-target={12}
              data-kpi-prefix=""
              data-kpi-suffix=" Meses"
              data-kpi-decimals={0}
              className="font-sans text-[32px] font-semibold leading-[36px] tracking-[-1px] tabular-nums text-obsidian-charcoal lg:text-[72px] lg:leading-[74px] lg:tracking-[-2.88px]"
            >
              {governanceMetric.value}
            </p>
            <p className="text-pretty font-sans text-[15px] leading-[24px] text-subdued-graphite">
              {governanceMetric.description}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
