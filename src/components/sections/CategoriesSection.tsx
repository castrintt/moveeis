import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { CATEGORIES_CONTENT } from "@/content/institutional";

export function CategoriesSection() {
  return (
    <Section
      id="categorias"
      className="overflow-hidden border-b border-light-outline bg-light-surface py-section-md lg:motion-safe:flex lg:motion-safe:min-h-screen lg:motion-safe:flex-col lg:motion-safe:justify-center"
    >
      <Container>
        <div className="mb-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
            <div>
              <span className="mb-gutter-sm block font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                {CATEGORIES_CONTENT.eyebrow}
              </span>
              <Heading
                as="h2"
                className="font-sans text-[26px] font-semibold leading-[30px] tracking-[-0.6px] text-obsidian-charcoal lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]"
              >
                {CATEGORIES_CONTENT.title}
              </Heading>
            </div>

            <div className="flex items-center gap-gutter-lg font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
              <span>{CATEGORIES_CONTENT.badge}</span>
              <span className="tabular-nums text-obsidian-charcoal">
                <span data-categories-counter>01</span> — 05
              </span>
            </div>
          </div>

          <div className="relative mt-gutter-lg h-px w-full bg-light-outline">
            <span
              data-categories-progress
              className="block h-full w-full origin-left scale-x-0 bg-solar-amber"
              aria-hidden="true"
            />
          </div>
        </div>

        <ul
          id="categories-index"
          data-categories-track
          className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2 lg:motion-safe:flex lg:motion-safe:flex-nowrap lg:motion-safe:gap-gutter-xl lg:motion-safe:pr-gutter-md lg:motion-safe:will-change-transform"
        >
          {CATEGORIES_CONTENT.categories.map((category) => (
            <li
              key={category.id}
              data-categories-panel
              className="lg:motion-safe:w-[58vw] lg:motion-safe:max-w-[780px] lg:motion-safe:shrink-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline bg-light-surface-container lg:motion-safe:h-[50vh] lg:motion-safe:max-h-[460px]">
                {category.imageSrc && category.imageAlt && (
                  <div
                    data-categories-img
                    className="relative h-full w-full lg:motion-safe:scale-[1.16]"
                  >
                    <Image
                      src={category.imageSrc}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-gutter-lg border-b border-light-outline pb-gutter-md pt-gutter-lg">
                <div className="flex items-baseline gap-gutter-md">
                  <span className="font-mono text-sm font-medium tracking-[0.4px] tabular-nums text-warm-graphite">
                    {category.number}
                    <span className="text-[#F9B800]">.</span>
                  </span>
                  <h3 className="font-sans text-[26px] font-semibold leading-[32px] tracking-[-0.6px] text-obsidian-charcoal lg:text-[32px] lg:leading-[38px]">
                    {category.title}
                  </h3>
                </div>
                <p className="font-sans text-[15px] leading-[24px] text-warm-graphite">
                  {category.subtitle}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
