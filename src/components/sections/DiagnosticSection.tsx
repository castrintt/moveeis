import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Link } from "@/components/ui/Link";
import { Section } from "@/components/ui/Section";
import { DIAGNOSTIC_CONTENT } from "@/content/institutional";

export function DiagnosticSection() {
  return (
    <Section id="diagnostico" className="bg-light-surface py-section-lg">
      <Container>
        <div className="mb-gutter-xl">
          <span className="mb-gutter-sm block font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
            {DIAGNOSTIC_CONTENT.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 border-y border-light-outline lg:grid-cols-2">
          {DIAGNOSTIC_CONTENT.paths.map((path, index) => {
            const isFirst = index === 0;
            return (
              <div
                key={path.eyebrow}
                id={path.id}
                className={`flex flex-col justify-between gap-gutter-xl py-gutter-xl ${
                  isFirst
                    ? "border-b border-light-outline lg:border-b-0 lg:border-r lg:pr-gutter-xl"
                    : "lg:pl-gutter-xl"
                }`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-warm-graphite">
                    {path.eyebrow}
                  </span>
                  <Heading
                    as="h2"
                    className="text-balance font-sans text-[26px] font-semibold leading-[30px] tracking-[-0.6px] text-obsidian-charcoal lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]"
                  >
                    {path.title}
                  </Heading>
                  <p className="max-w-lg text-pretty font-sans text-[15px] leading-[24px] text-subdued-graphite">
                    {path.description}
                  </p>
                </div>

                <div>
                  <Link
                    href={path.ctaHref}
                    className={
                      path.variant === "primary"
                        ? "group inline-flex items-center gap-gutter-md rounded-xs bg-light-primary px-gutter-lg py-gutter-md font-sans text-xs font-semibold uppercase tracking-wider text-light-on-primary transition-all hover:bg-stone-charcoal active:scale-[0.985]"
                        : "group inline-flex items-center gap-gutter-md rounded-xs border border-obsidian-charcoal bg-transparent px-gutter-lg py-gutter-md font-sans text-xs font-semibold uppercase tracking-wider text-obsidian-charcoal transition-all hover:bg-obsidian-charcoal hover:text-warm-ivory active:scale-[0.985]"
                    }
                  >
                    <span>{path.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className={`transition-transform group-hover:translate-x-1.5 ${
                        path.variant === "primary" ? "text-solar-amber" : ""
                      }`}
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
