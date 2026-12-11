import { Fragment } from "react";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { POLO_UBA_CONTENT } from "@/content/institutional";

export function PoloUbaSection() {
  return (
    <Section
      id="polo-uba"
      className="bg-obsidian-charcoal py-section-lg text-dark-on-surface"
    >
      <Container className="flex flex-col gap-gutter-xl">
        <blockquote className="max-w-5xl text-balance font-sans text-[28px] font-medium leading-[34px] tracking-[-0.75px] text-[#F4F1EA] lg:text-[52px] lg:leading-[57px] lg:tracking-[-1.8px]">
          <span className="sr-only">{POLO_UBA_CONTENT.quote}</span>
          <span aria-hidden="true">
            {POLO_UBA_CONTENT.quote.split(" ").map((word, index, words) => (
              <Fragment key={index}>
                <span data-scrub-word="" className="text-[#F4F1EA]">
                  {word}
                </span>
                {index < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </span>
        </blockquote>

        <div className="flex flex-col justify-between gap-gutter-lg border-t border-dark-outline pt-gutter-xl md:flex-row md:items-center">
          <p className="font-sans text-[15px] leading-[24px] text-dark-on-surface-variant">
            {POLO_UBA_CONTENT.attribution}
          </p>

          <Link
            href={POLO_UBA_CONTENT.ctaHref}
            className="group inline-flex items-center gap-gutter-md self-start rounded-xs border border-dark-on-surface px-gutter-lg py-gutter-md font-sans text-xs font-semibold uppercase tracking-wider text-dark-on-surface transition-all hover:border-solar-amber hover:bg-solar-amber hover:text-obsidian-charcoal active:scale-[0.985] md:self-auto"
          >
            <span>{POLO_UBA_CONTENT.ctaLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
