"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger scrubs stay in sync.
 * Same-page menu links (/#about, #stays…) glide to their section; Lenis honours
 * scroll-padding-top, so each one still lands exactly under the header.
 * Off for reduced motion. Stops itself while the menu or lightbox locks the page.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, stopInertiaOnNavigate: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // the mobile menu and the lightbox lock <html> with overflow:hidden; pause Lenis meanwhile
    const html = document.documentElement;
    const sync = () => (html.style.overflow === "hidden" ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["style"] });

    // capture phase: runs before Next's <Link> handler, which then skips its own (instant) jump
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      // the mobile menu locks <html> while open: wait for it to unlock, then glide
      let tries = 0;
      const go = () => {
        if (html.style.overflow === "hidden" && tries++ < 20) return requestAnimationFrame(go);
        lenis.start();
        lenis.scrollTo(el, {
          duration: 1.2,
          force: true,
          // update the address only once landed (Next reacts to history changes with its own jump)
          onComplete: () => url.hash !== location.hash && history.replaceState(history.state, "", url.hash),
        });
      };
      go();
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      mo.disconnect();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
