"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function MotionDetails() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const progress = document.querySelector<HTMLElement>(".rs-track");
    const photo = document.querySelector<HTMLElement>(".rs-editorial-media");
    const animations = new Set<Animation>();
    let frame = 0;

    // Scroll stays native. Read layout together, then update only the affected layers.
    function measure() {
      frame = 0;
      const height = window.innerHeight;
      const range = document.documentElement.scrollHeight - height;
      const rect = photo?.getBoundingClientRect();
      progress?.style.setProperty("--rs-progress", String(clamp(scrollY / Math.max(1, range))));
      if (reduced.matches) return;
      if (rect && rect.top < height && rect.bottom > 0) {
        const phase = clamp((height - rect.top) / (height + rect.height));
        photo!.style.setProperty("--rs-drift", (phase * 12 - 6).toFixed(2) + "%");
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    function stop() {
      animations.forEach(a => a.cancel());
      animations.clear();
    }

    function preference() {
      if (reduced.matches) stop();
      schedule();
    }

    const reveal = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        reveal.unobserve(el);
        if (reduced.matches) continue;
        // Never replay the entrance over content restored in the middle of a page.
        if (entry.boundingClientRect.top < innerHeight * .28) continue;
        const heading = el.classList.contains("rs-section-head");
        const animation = el.animate(heading ? [
          { clipPath:"inset(0 0 80% 0)", transform:"translateY(12px)" },
          { clipPath:"inset(0 0 0% 0)", transform:"translateY(0)" }
        ] : [
          { opacity:.35, transform:"translateY(16px)" },
          { opacity:1, transform:"translateY(0)" }
        ], { duration:heading ? 610 : 490, easing:"cubic-bezier(.2,.76,.25,1)", delay, fill:"backwards" });
        delay = Math.min(135, delay + 45);
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold:.08 });

    const artwork = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    document.querySelectorAll(".rs-plate, .rs-graph").forEach(el => artwork.observe(el));
    document.querySelectorAll("[data-reveal],.rs-card,.rs-team-list article,.rs-editorial-copy,.rs-foot-head")
      .forEach(el => reveal.observe(el));
    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    schedule();
    window.addEventListener("scroll", schedule, { passive:true });
    window.addEventListener("pageshow", schedule);
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", preference);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      size.disconnect();
      artwork.disconnect();
      reveal.disconnect();
      reduced.removeEventListener("change", preference);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pageshow", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return null;
}
