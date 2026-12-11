"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { MethodChapter } from "@/types/institutional";

gsap.registerPlugin(ScrollTrigger);

interface MethodSectionProps {
  eyebrow: string;
  headlineBefore: string;
  headlineHighlight: string;
  headlineAfter: string;
  subtitle: string;
  previewSubtitle: string;
  imageSrc: string;
  imageAlt: string;
  chapters: MethodChapter[];
}

export function MethodSection({
  eyebrow,
  headlineBefore,
  headlineHighlight,
  headlineAfter,
  subtitle,
  previewSubtitle,
  imageSrc,
  imageAlt,
  chapters,
}: MethodSectionProps) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "01");
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const chaptersListRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const previewImageWrapRef = useRef<HTMLDivElement>(null);
  const activeChapter =
    chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  useEffect(() => {
    if (!mobileModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileModalOpen]);

  const handleChapterClick = (chapterId: string) => {
    setActiveId(chapterId);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setMobileModalOpen(true);
    }
  };

  useEffect(() => {
    const listEl = chaptersListRef.current;
    if (!listEl) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const items = gsap.utils.toArray<HTMLElement>(
            "[data-method-chapter]",
            listEl
          );
          items.forEach((item) => {
            const chapterId = item.dataset.methodChapter;
            if (!chapterId) return;
            ScrollTrigger.create({
              trigger: item,
              start: "top center",
              end: "bottom center",
              onEnter: () => setActiveId(chapterId),
              onEnterBack: () => setActiveId(chapterId),
            });
          });

          if (progressLineRef.current) {
            gsap.fromTo(
              progressLineRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: listEl,
                  start: "top center",
                  end: "bottom center",
                  scrub: true,
                },
              }
            );
          }
        }, listEl);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, [chapters]);

  useEffect(() => {
    const wrap = previewImageWrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const img = wrap.querySelector("img");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.55,
          ease: "power3.out",
          clearProps: "clipPath",
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, [activeChapter?.id]);

  return (
    <Section
      id="metodo"
      className="border-b border-dark-outline bg-dark-surface py-section-lg text-dark-on-surface"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-gutter-xl border-b border-dark-outline pb-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="mb-gutter-md block font-mono text-xs font-medium uppercase tracking-[1.1px] text-solar-amber">
              {eyebrow}
            </span>
            <Heading
              as="h2"
              className="text-balance font-sans text-[30px] font-semibold leading-[34px] tracking-[-0.9px] text-dark-on-surface lg:text-[56px] lg:leading-[60px] lg:tracking-[-2.24px]"
            >
              {headlineBefore}
              <span className="font-serif text-[32px] font-normal italic leading-[36px] tracking-[-0.6px] text-solar-amber lg:text-[68px] lg:leading-[71px] lg:tracking-[-1.36px]">
                {headlineHighlight}
              </span>
              {headlineAfter}
            </Heading>
          </div>
          <div className="lg:col-span-5">
            <p className="text-pretty font-sans text-[15px] leading-[24px] text-dark-on-surface-variant">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-gutter-xl pt-gutter-xl lg:grid-cols-12">
          <div
            ref={chaptersListRef}
            className="relative divide-y divide-dark-outline border-b border-dark-outline pl-gutter-md lg:col-span-7"
            id="method-chapters"
            role="tablist"
            aria-label="Capítulos do Método Moveeis"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 top-0 hidden w-px bg-dark-outline lg:block"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full origin-top bg-[#F9B800]"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapter?.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  data-method-chapter={chapter.id}
                  aria-selected={isActive}
                  aria-controls="method-preview-panel"
                  onClick={() => handleChapterClick(chapter.id)}
                  className="group flex w-full flex-col gap-gutter-md py-gutter-xl text-left transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-gutter-md">
                    <div className="flex items-baseline gap-gutter-lg">
                      <span
                        className={`font-mono text-sm font-medium tracking-[0.4px] tabular-nums ${
                          isActive
                            ? "text-solar-amber"
                            : "text-dark-on-surface-variant"
                        }`}
                      >
                        {chapter.number}
                      </span>
                      <Heading
                        as="h3"
                        className="font-sans text-[28px] font-semibold leading-[34px] tracking-[-0.6px] text-dark-on-surface transition-colors group-hover:text-solar-amber"
                      >
                        {chapter.title}
                      </Heading>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-sm font-medium tracking-[0.4px] ${
                        isActive
                          ? "text-solar-amber"
                          : "text-dark-on-surface-variant group-hover:text-solar-amber"
                      }`}
                    >
                      →
                    </span>
                  </div>
                  <p className="max-w-xl pl-gutter-xl text-pretty font-sans text-[15px] leading-[24px] text-dark-on-surface-variant">
                    {chapter.description}
                  </p>
                </button>
              );
            })}
          </div>

          {activeChapter && (
            <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
              <article
                id="method-preview-panel"
                role="tabpanel"
                className="overflow-hidden rounded-md border border-dark-outline bg-dark-surface-container"
              >
                <div className="relative">
                  <div
                    ref={previewImageWrapRef}
                    className="relative h-80 w-full overflow-hidden"
                  >
                    <Image
                      key={activeChapter.imageSrc || imageSrc}
                      src={activeChapter.imageSrc || imageSrc}
                      alt={activeChapter.imageAlt || imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between border-b border-dark-outline px-gutter-lg pb-gutter-sm pt-gutter-lg">
                    <span
                      id="preview-chapter-badge"
                      className="font-mono text-xs font-medium uppercase tracking-[1.1px] tabular-nums text-solar-amber"
                    >
                      CAPÍTULO {activeChapter.number} / 04
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-dark-on-surface-variant">
                      {previewSubtitle}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-sm p-gutter-lg">
                  <Heading
                    as="h4"
                    id="preview-chapter-title"
                    className="font-sans text-[22px] font-semibold leading-[28px] tracking-[-0.4px] text-dark-on-surface"
                  >
                    {activeChapter.title}
                  </Heading>
                  <p
                    id="preview-chapter-desc"
                    className="text-pretty font-sans text-[15px] leading-[24px] text-dark-on-surface-variant"
                  >
                    {activeChapter.description}
                  </p>
                </div>
              </article>
            </div>
          )}
        </div>
      </Container>

      {mobileModalOpen && activeChapter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-chapter-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileModalOpen(false)}
        >
          <article
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-md border border-dark-outline bg-dark-surface-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fechar detalhes do capítulo"
              onClick={() => setMobileModalOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-dark-outline bg-dark-surface/90 font-mono text-base text-dark-on-surface transition-colors hover:border-solar-amber hover:text-solar-amber"
            >
              ×
            </button>
            <div className="relative">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={activeChapter.imageSrc || imageSrc}
                  alt={activeChapter.imageAlt || imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-b border-dark-outline px-gutter-lg pb-gutter-sm pt-gutter-lg">
                <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] tabular-nums text-solar-amber">
                  CAPÍTULO {activeChapter.number} / 04
                </span>
                <span className="font-mono text-xs font-medium uppercase tracking-[1.1px] text-dark-on-surface-variant">
                  {previewSubtitle}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-sm p-gutter-lg">
              <Heading
                as="h4"
                id="modal-chapter-title"
                className="font-sans text-[22px] font-semibold leading-[28px] tracking-[-0.4px] text-dark-on-surface"
              >
                {activeChapter.title}
              </Heading>
              <p className="text-pretty font-sans text-[15px] leading-[24px] text-dark-on-surface-variant">
                {activeChapter.description}
              </p>
            </div>
          </article>
        </div>
      )}
    </Section>
  );
}