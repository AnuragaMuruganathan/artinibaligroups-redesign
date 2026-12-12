"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-triggered reveals. Everything animates transform / opacity / clip-path
 * only, stays inside its own tile, and plays once. No pinning.
 *
 * Reveals use an IntersectionObserver (reliable on long stacked phone layouts,
 * fast scrolls and anchor jumps); when one element reveals, everything before it
 * in the page reveals too, so nothing is left blank above the viewport.
 * ScrollTrigger is used only for the scrubbed image drift.
 */
export default function ScrollFx() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (ctx) => {
        const items = gsap.utils.toArray<HTMLElement>('[data-fx="tile"], [data-fx="text"], [data-fx="rise"]');
        const done = new WeakSet<HTMLElement>();

        const reveal = (el: HTMLElement) => {
          if (done.has(el)) return;
          done.add(el);
          io.unobserve(el);
          ctx.add(() => {
            const fx = el.dataset.fx;
            if (fx === "tile") {
              const img = el.querySelector<HTMLElement>("img.cover");
              const tl = gsap.timeline();
              tl.to(el, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "expo.out" });
              if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "expo.out", clearProps: "scale" }, 0);
            } else if (fx === "rise") {
              // each word rises out of its own mask, line by line
              gsap.to(el.querySelectorAll(".w"), { y: 0, duration: 0.9, ease: "expo.out", stagger: 0.045 });
            } else if (fx === "text") {
              const kids = [...el.children].filter((c) => !c.matches('[data-fx="rise"]'));
              gsap.to(kids, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.07 });
            }
          });
        };

        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              const idx = items.indexOf(e.target as HTMLElement);
              // reveal this one and anything earlier in the page that was skipped past
              for (let i = 0; i <= idx; i++) {
                const r = items[i].getBoundingClientRect();
                if (i === idx || r.top < window.innerHeight) reveal(items[i]);
              }
            }
          },
          { rootMargin: "0px 0px 12% 0px", threshold: 0 },
        );
        items.forEach((el) => io.observe(el));

        const revealAll = () => items.forEach(reveal);
        window.addEventListener("beforeprint", revealAll);

        // scroll-lit statements: words brighten as they cross the screen (finished by the time the section is in place)
        gsap.utils.toArray<HTMLElement>('[data-fx="lit"]').forEach((el) => {
          gsap.to(el.querySelectorAll(".w"), {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 92%", end: "center 62%", scrub: 0.4 },
          });
        });

        // aperture: an image window opens from a narrow slit as it scrolls in (fully open once the section is in place)
        gsap.utils.toArray<HTMLElement>('[data-fx="aperture"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 34% 0% 34%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 98%", end: "top 40%", scrub: 0.5 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-fx="drift"]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });

        // ---- choreography in the spirit of the reference: everything is scrubbed by scroll and
        // ---- settles exactly when its section reaches the top (no pinning, nothing leaves its section)
        // once an entrance has played through it stays settled (scrolling back up does not undo it)
        const settle = (self: ScrollTrigger) => {
          const a = self.animation;
          self.kill(false, true);
          if (a) {
            gsap.killTweensOf(a);
            a.progress(1);
          }
        };
        const rnd = (i: number, k: number) => {
          const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
          return x - Math.floor(x);
        };
        const fromFor = (type: string, i: number): gsap.TweenVars => {
          if (type === "slide") return { xPercent: 45 + i * 14, opacity: 0 };
          if (type === "stack") return { yPercent: 70 + i * 22, scale: 0.88, opacity: 0 };
          if (type === "scatter") return { x: (rnd(i, 1) - 0.5) * 560, y: (rnd(i, 2) - 0.35) * 380, rotate: (rnd(i, 3) - 0.5) * 18, scale: 0.55, opacity: 0 };
          if (type === "zoom") return { scale: 0.82, opacity: 0 };
          return { yPercent: 38 + i * 10, rotate: i % 2 ? 3 : -3, scale: 0.92, opacity: 0 }; // rise
        };
        const sections = new Set<HTMLElement>();
        gsap.utils.toArray<HTMLElement>("[data-enter]").forEach((el) => {
          const s = el.closest<HTMLElement>("section");
          if (s) sections.add(s);
        });
        const desk = window.matchMedia("(min-width: 1024px)").matches;
        sections.forEach((s) => {
          const els = [...s.querySelectorAll<HTMLElement>("[data-enter]")];
          if (desk) {
            const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: "top bottom", end: "clamp(top 12%)", scrub: 0.6, onLeave: settle } });
            els.forEach((el, i) => tl.from(el, { ...fromFor(el.dataset.enter ?? "rise", i), ease: "power2.out", duration: 1 }, i * 0.1));
          } else {
            // phones: half the travel, settled within a short scroll so cards are in place as they come into view
            const half = (v: gsap.TweenVars): gsap.TweenVars =>
              Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === "number" && /^(x|y|xPercent|yPercent|rotate)$/.test(k) ? x / 2 : x]));
            els.forEach((el, i) =>
              gsap.from(el, {
                ...half(fromFor(el.dataset.enter ?? "rise", i % 2)),
                ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top bottom", end: "clamp(top 82%)", scrub: 0.4, onLeave: settle },
              }),
            );
          }
        });

        // stays interlude (reversible): the headline parts meet, and the three arches fan out
        // from one stack into a row as it scrolls in; on the way out they lift at different speeds
        gsap.utils.toArray<HTMLElement>(".stays-scene").forEach((sc) => {
          const vw = () => window.innerWidth;
          const enter = gsap.timeline({ scrollTrigger: { trigger: sc, start: "top bottom", end: "top 10%", scrub: 0.7 } });
          sc.querySelectorAll<HTMLElement>("[data-from]").forEach((w) => {
            const dir = Number(w.dataset.from) || 0;
            enter.fromTo(w, { x: () => dir * vw() * 0.16, y: dir === 0 ? 60 : 0, opacity: 0.1 }, { x: 0, y: 0, opacity: 1, ease: "power2.out", duration: 0.8 }, 0);
          });
          const arches = [...sc.querySelectorAll<HTMLElement>("[data-arch]")];
          arches.forEach((el) => {
            const side = Number(el.dataset.arch) || 0;
            enter.fromTo(
              el,
              // pivot on the bottom inner corner, so the starting pose never dips below the section
              { xPercent: side * -104, rotate: side * -8, scale: side === 0 ? 0.92 : 0.86, transformOrigin: side < 0 ? "100% 100%" : side > 0 ? "0% 100%" : "50% 100%" },
              { xPercent: 0, rotate: 0, scale: 1, ease: "power3.out", duration: 1 },
              0.2,
            );
          });

          const exit = gsap.timeline({ scrollTrigger: { trigger: sc, start: "top top", end: "bottom top", scrub: 0.7 } });
          exit.fromTo(sc.querySelector(".ss-words"), { y: 0, opacity: 1 }, { y: -70, opacity: 0.3, ease: "none", immediateRender: false }, 0);
          arches.forEach((el) => {
            const side = Number(el.dataset.arch) || 0;
            exit.fromTo(el, { yPercent: 0 }, { yPercent: side === 0 ? -6 : -16, ease: "none", immediateRender: false }, 0);
          });
        });

        // column interlude (reversible): the lines rise out of their masks and the photo panel
        // opens from the bottom as it scrolls in; columns drift against each other on the way
        // through, and the lines part sideways as it scrolls out
        gsap.utils.toArray<HTMLElement>(".col-scene").forEach((sc) => {
          const lines = [...sc.querySelectorAll<HTMLElement>(".cs-in")];
          const panel = sc.querySelector<HTMLElement>(".cs-cols");
          const enter = gsap.timeline({ scrollTrigger: { trigger: sc, start: "top bottom", end: "top 10%", scrub: 0.7 } });
          lines.forEach((l, i) => enter.fromTo(l, { yPercent: 105 }, { yPercent: 0, ease: "power3.out", duration: 0.6 }, 0.15 + i * 0.14));
          const q = sc.querySelector(".cs-quote");
          if (q) enter.fromTo(q, { scale: 0.3, rotate: 150, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, rotate: 180, opacity: 1, ease: "back.out(2)", duration: 0.5 }, 0.05);
          if (panel)
            enter.fromTo(panel, { clipPath: "inset(38% 6% 0% 6% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.out", duration: 1 }, 0);

          sc.querySelectorAll<HTMLElement>("[data-drift]").forEach((c) => {
            const d = Number(c.dataset.drift) || 0;
            gsap.fromTo(c, { y: d * -70 }, { y: d * 70, ease: "none", scrollTrigger: { trigger: sc, start: "top bottom", end: "bottom top", scrub: 0.5 } });
          });

          const exit = gsap.timeline({ scrollTrigger: { trigger: sc, start: "top top", end: "bottom top", scrub: 0.7 } });
          sc.querySelectorAll<HTMLElement>(".cs-line").forEach((l, i) =>
            exit.fromTo(l, { x: 0, opacity: 1 }, { x: () => (i === 1 ? 1 : -1) * window.innerWidth * 0.05, opacity: 0.25, ease: "none", immediateRender: false }, 0),
          );
        });

        // numbers count up once they are seen
        const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
        const cio = new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            cio.unobserve(el);
            const n = { v: 0 };
            const to = Number(el.dataset.count);
            ctx.add(() => gsap.to(n, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(n.v)); } }));
          }
        }, { threshold: 0.6 });
        counters.forEach((el) => { el.textContent = "0"; cio.observe(el); });

        return () => {
          io.disconnect();
          cio.disconnect();
          counters.forEach((el) => (el.textContent = el.dataset.count ?? el.textContent));
          window.removeEventListener("beforeprint", revealAll);
        };
      });

      // keep drift positions right when fonts, images or the footer change the page height
      let t = 0;
      const refresh = () => {
        clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      };
      const ro = new ResizeObserver(refresh);
      ro.observe(document.body);
      document.fonts?.ready.then(refresh);
      return () => {
        clearTimeout(t);
        ro.disconnect();
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
