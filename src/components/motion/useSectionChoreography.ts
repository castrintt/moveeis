"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSectionChoreography(
  containerRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isCancelled = false;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const categorias = container.querySelector<HTMLElement>("#categorias");
        const track = categorias?.querySelector<HTMLElement>(
          "[data-categories-track]"
        );
        if (!categorias || !track) return;

        const progress = categorias.querySelector<HTMLElement>(
          "[data-categories-progress]"
        );
        const counter = categorias.querySelector<HTMLElement>(
          "[data-categories-counter]"
        );
        const imgs = gsap.utils.toArray<HTMLElement>(
          "[data-categories-img]",
          categorias
        );

        const getScrollDistance = () =>
          Math.max(
            0,
            track.scrollWidth - (track.parentElement?.clientWidth ?? 0)
          );

        let lastStep = 1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: categorias,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const step = Math.min(
                5,
                Math.max(1, Math.round(self.progress * 4) + 1)
              );
              if (step !== lastStep) {
                lastStep = step;
                if (counter) {
                  counter.textContent = String(step).padStart(2, "0");
                }
              }
            },
          },
        });

        tl.to(track, { x: () => -getScrollDistance(), ease: "none" }, 0);
        if (progress) {
          tl.to(progress, { scaleX: 1, ease: "none" }, 0);
        }
        if (imgs.length > 0) {
          tl.fromTo(imgs, { xPercent: -7 }, { xPercent: 7, ease: "none" }, 0);
        }
      }, container);

      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const header = document.querySelector("header");
        const hero = container.querySelector("main > section:first-of-type");
        const metodo = container.querySelector("#metodo");
        const poloUba = container.querySelector("#polo-uba");
        const footer = container.querySelector("footer");

        // 1. Transicoes estilo Floema (curtain/overlap com scrub)
        if (hero && metodo) {
          gsap.set(metodo, { position: "relative", zIndex: 10 });
          gsap.to(hero, {
            scale: 0.97,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: metodo,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          });
        }

        if (footer) {
          // Uncover fisico do SiteFooter (lg:sticky lg:bottom-0 lg:z-0) sob main (z-10)
          void footer;
        }

        // 2.5. Curtain Unmask em imagens marcadas (Hero e Case CEL Moveis)
        const curtainWrappers = gsap.utils.toArray<HTMLElement>(
          "[data-curtain-image]",
          container
        );
        curtainWrappers.forEach((wrapper) => {
          const innerImg = wrapper.querySelector("img");
          gsap.fromTo(
            wrapper,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.0,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: wrapper,
                start: "top 85%",
                once: true,
              },
            }
          );
          if (innerImg) {
            gsap.fromTo(
              innerImg,
              { scale: 1.12 },
              {
                scale: 1.0,
                duration: 1.0,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: wrapper,
                  start: "top 85%",
                  once: true,
                },
              }
            );
          }
        });

        // 2. Parallax sutil em imagens e card elevado do Hero
        const images = gsap.utils.toArray<HTMLElement>(
          "main section:not(#categorias) img",
          container
        );
        images.forEach((img) => {
          gsap.to(img, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        if (hero) {
          const heroCard = hero.querySelector<HTMLElement>("[class*='shadow']");
          if (heroCard) {
            gsap.to(heroCard, {
              yPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        }

        // 3. Reveal editorial em titulos display/headline (somente gsap.from)
        const headings = gsap.utils.toArray<HTMLElement>(
          "main section h1, main section h2",
          container
        );
        headings.forEach((heading) => {
          gsap.from(heading, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Reveal em KPIs + Contagem editorial + Setas diagonais (#resultados)
        const kpis = gsap.utils.toArray<HTMLElement>(
          "#resultados .font-mono",
          container
        );
        if (kpis.length > 0) {
          gsap.from(kpis, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#resultados",
              start: "top 80%",
              once: true,
            },
          });
        }

        const kpiCounters = gsap.utils.toArray<HTMLElement>(
          "#resultados [data-kpi-counter]",
          container
        );
        kpiCounters.forEach((el) => {
          const target = Number(el.dataset.kpiTarget ?? "0");
          const prefix = el.dataset.kpiPrefix ?? "";
          const suffix = el.dataset.kpiSuffix ?? "";
          const decimals = Number(el.dataset.kpiDecimals ?? "0");
          const finalText = el.textContent ?? "";
          const state = { value: 0 };

          const renderValue = (val: number) => {
            const formatted =
              decimals > 0
                ? val.toFixed(decimals).replace(".", ",")
                : String(Math.round(val));
            el.textContent = `${prefix}${formatted}${suffix}`;
          };

          const playCounter = () => {
            gsap.killTweensOf(state);
            state.value = 0;
            renderValue(0);
            gsap.to(state, {
              value: target,
              duration: 1.3,
              ease: "power3.out",
              onUpdate: () => renderValue(state.value),
              onComplete: () => {
                el.textContent = finalText;
              },
            });
          };

          const resetCounter = () => {
            gsap.killTweensOf(state);
            state.value = 0;
            renderValue(0);
          };

          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            end: "bottom 10%",
            onEnter: playCounter,
            onEnterBack: playCounter,
            onLeave: resetCounter,
            onLeaveBack: resetCounter,
          });
        });

        const kpiArrows = gsap.utils.toArray<HTMLElement>(
          "#resultados [data-kpi-arrow]",
          container
        );
        if (kpiArrows.length > 0) {
          gsap.from(kpiArrows, {
            x: -10,
            y: 10,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: "#resultados",
              start: "top 80%",
              once: true,
            },
          });
        }

        // Word-by-word scroll scrub highlight (#polo-uba)
        const scrubWords = gsap.utils.toArray<HTMLElement>(
          "[data-scrub-word]",
          container
        );
        if (scrubWords.length > 0 && poloUba) {
          gsap.fromTo(
            scrubWords,
            { color: "#57524E" },
            {
              color: "#F4F1EA",
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: poloUba,
                start: "top 78%",
                end: "center 42%",
                scrub: true,
              },
            }
          );
        }

        // Reveal em linhas divisorias hairline
        const hairlines = gsap.utils.toArray<HTMLElement>(
          "main hr, main [data-hairline]",
          container
        );
        hairlines.forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          });
        });

        // 4. Adaptacao suave de tema/contraste + barra de progresso 1px do SiteHeader
        if (header) {
          const scrollProgress = header.querySelector<HTMLElement>(
            "[data-scroll-progress]"
          );
          if (scrollProgress) {
            gsap.to(scrollProgress, {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
              },
            });
          }

          const darkSections = [metodo, poloUba].filter(
            (el): el is Element => el !== null
          );

          const updateHeaderTheme = () => {
            const headerRect = header.getBoundingClientRect();
            const probeY = headerRect.bottom * 0.5;
            const isOverDark = darkSections.some((sec) => {
              const rect = sec.getBoundingClientRect();
              return rect.top <= probeY && rect.bottom >= probeY;
            });
            header.setAttribute("data-theme", isOverDark ? "dark" : "light");
          };

          darkSections.forEach((sec) => {
            ScrollTrigger.create({
              trigger: sec,
              start: "top 40px",
              end: "bottom 40px",
              onEnter: updateHeaderTheme,
              onLeave: updateHeaderTheme,
              onEnterBack: updateHeaderTheme,
              onLeaveBack: updateHeaderTheme,
            });
          });
        }
      }, container);

      return () => ctx.revert();
    });

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      isCancelled = true;
      mm.revert();
    };
  }, [containerRef]);
}
