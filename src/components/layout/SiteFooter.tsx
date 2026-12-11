import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { FOOTER_CONTENT } from "@/content/institutional";

export function SiteFooter() {
  return (
    <footer className="border-t border-obsidian-charcoal bg-solar-amber pb-gutter-xl pt-section-md text-obsidian-charcoal lg:sticky lg:bottom-0 lg:z-0 motion-reduce:static">
      <Container className="flex flex-col gap-gutter-xl">
        <div className="border-b border-obsidian-charcoal pb-gutter-xl">
          <p className="max-w-3xl text-balance font-sans text-[26px] font-semibold leading-[30px] tracking-[-0.6px] text-obsidian-charcoal lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]">
            {FOOTER_CONTENT.closingLine}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-xl py-gutter-lg md:grid-cols-12">
          <div className="flex flex-col gap-gutter-md md:col-span-4">
            <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-obsidian-charcoal">
              NAVEGAÇÃO
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {FOOTER_CONTENT.navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[15px] leading-[24px] text-obsidian-charcoal hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-md md:col-span-5">
            <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-obsidian-charcoal">
              INSTITUCIONAL
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="font-sans text-[15px] leading-[24px] text-obsidian-charcoal">
                {FOOTER_CONTENT.institutional.location}
              </li>
              <li>
                <Link
                  href={`mailto:${FOOTER_CONTENT.institutional.email}`}
                  className="font-sans text-[15px] leading-[24px] text-obsidian-charcoal hover:underline"
                >
                  {FOOTER_CONTENT.institutional.email}
                </Link>
              </li>
              <li className="font-sans text-[15px] leading-[24px] text-obsidian-charcoal">
                {FOOTER_CONTENT.institutional.handle}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-md md:col-span-3">
            <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-obsidian-charcoal">
              LEGAL
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {FOOTER_CONTENT.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[15px] leading-[24px] text-obsidian-charcoal hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden border-t border-obsidian-charcoal pt-gutter-xl">
          <p className="select-none font-sans text-[48px] font-semibold leading-none tracking-tighter text-obsidian-charcoal lg:text-[72px]">
            mov<span>e</span>
            <span>e</span>is.com®
          </p>
        </div>
      </Container>
    </footer>
  );
}
