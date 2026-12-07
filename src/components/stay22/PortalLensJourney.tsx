"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number) {
  const p = clamp(t);
  return p * p * (3 - 2 * p);
}
function center(rect: DOMRect) {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export function PortalLensJourney({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scene.current;
    const glass = lens.current;
    if (!root || !glass) return;

    const eye = root.querySelector<HTMLElement>(".rs-journey-eye i");
    const stack = root.querySelector<HTMLElement>(".pb-row-stacked-content");
    const firstCard = root.querySelector<HTMLElement>("#creators");
    const firstTrack = root.querySelector<HTMLElement>("#placeholder0");
    const lastTrack = root.querySelector<HTMLElement>("#placeholder1");
    const photos = Array.from(root.querySelectorAll<HTMLElement>(".rs-optical-photo"));
    const rings = Array.from(root.querySelectorAll<HTMLElement>(".rs-lens-ring"));
    const sources = photos.map(photo => photo.querySelector("img"));
    const samples = Array.from(glass.querySelectorAll<HTMLElement>(".rs-journey-sample"));
    if (!eye || !stack || !firstCard || !firstTrack || !lastTrack || photos.length !== 2 || rings.length !== 2) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let settleUntil = 0;

    const park = (phase: "home" | "amber" | "dark") => {
      root.dataset.journey = phase;
      glass.hidden = true;
    };

    const render = (now: number) => {
      frame = 0;
      if (motion.matches) { park("home"); return; }

      const height = window.innerHeight;
      const width = document.documentElement.clientWidth;
      const scrolled = -root.getBoundingClientRect().top;
      const last = lastTrack.getBoundingClientRect();
      if (last.bottom < 0) { park("dark"); return; }

      const start = eye.getBoundingClientRect();
      const origin = center(start);
      const launch = Math.min(48, height * .05);
      if (scrolled <= launch) { park("home"); return; }

      const a = photos[0].getBoundingClientRect();
      const b = photos[1].getBoundingClientRect();
      const amber = rings[0].getBoundingClientRect();
      const dark = rings[1].getBoundingClientRect();
      const first = center(amber);
      const second = center(dark);
      const media = photos[0].parentElement!;
      const mediaTop = media.offsetTop;
      const track = firstTrack.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(firstCard).top);
      const lockX = clamp(track.left + media.offsetLeft + photos[0].offsetWidth * .41, 82, width - 82);
      const lockY = clamp(stickyTop + mediaTop + photos[0].offsetHeight * .63, 130, height * .74);
      const radius = Math.min(78, width * .19);
      // On a single-column card the photo arrives below the copy. Dock as it
      // enters the screen so there is still scroll distance to inspect the laptop.
      const stackedLayout = mediaTop > photos[0].offsetHeight / 2;
      const arrival = track.top + scrolled + mediaTop
        + photos[0].offsetHeight * (stackedLayout ? .35 : .55)
        - height * (stackedLayout ? .83 : .62);
      const trip = clamp((scrolled - launch) / Math.max(1, arrival - launch));
      let x: number, y: number, size: number;
      let pupil = 0, exposure = 0, split = 100;

      if (trip < 1) {
        root.dataset.journey = "flight";
        // A small pupil skirts the portal, opening into the live lens only as it lands.
        const angle = trip * Math.PI * 1.4 - .6;
        const arcX = width * (.50 + .355 * Math.cos(angle));
        const arcY = height * (.50 + .14 * Math.sin(angle));
        const departure = ease(trip / .22);
        const landing = ease((trip - .63) / .37);
        x = mix(mix(origin.x, arcX, departure), first.x, landing);
        y = mix(mix(origin.y + (scrolled - launch) * departure, arcY, departure), first.y, landing);
        size = mix(mix(start.width, 34, departure), amber.width, landing);
        pupil = 1 - ease((trip - .6) / .38);
        photos[0].style.setProperty("--rs-native-glass", String(ease((trip - .96) / .04)));
      } else {
        // The incoming photo edge is the wipe. Its unpinned track also lets the
        // lens finish docking on short screens after the card itself sticks.
        const edge = b.top - lockY;
        const lead = Math.min(130, height * .16);
        const approach = ease((radius + lead - edge) / lead);
        if (approach === 0) { park("amber"); return; }
        const travelEdge = Math.min(b.top, last.top + (photos[1].offsetParent as HTMLElement).offsetTop) - lockY;
        const release = ease((-radius - travelEdge) / lead);
        if (release >= 1) { park("dark"); return; }
        root.dataset.journey = "transfer";
        x = mix(mix(first.x, lockX, approach), second.x, release);
        y = mix(mix(first.y, lockY, approach), second.y, release);
        size = mix(mix(amber.width, radius * 2, approach), dark.width, release);
        exposure = approach * (1 - release);
        photos[0].style.setProperty("--rs-native-glass", String(1 - approach));
        photos[1].style.setProperty("--rs-native-glass", String(release));
        split = clamp((b.top - y + size / 2) / size) * 100;
        // Match the photos' displayed crops, including their desktop/mobile aspect ratios.
        [a, b].forEach((rect, i) => {
          const sample = samples[i];
          const url = sources[i]?.currentSrc;
          if (url && sample.dataset.src !== url) {
            sample.style.backgroundImage = `url("${url}")`;
            sample.dataset.src = url;
          }
          sample.style.width = `${rect.width}px`;
          sample.style.height = `${rect.height}px`;
          sample.style.transform = `translate(${rect.left - x + size / 2}px, ${rect.top - y + size / 2}px)`;
        });
      }
      glass.style.width = glass.style.height = `${size}px`;
      glass.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      glass.style.setProperty("--rs-pupil", String(pupil));
      glass.style.setProperty("--rs-exposure", String(exposure));
      glass.style.setProperty("--rs-split", `${split}%`);
      glass.hidden = false;
      // Follow the existing card tilt and hotspot easing until their CSS transitions settle.
      if (now < settleUntil) frame = requestAnimationFrame(render);
    };
    function schedule() {
      settleUntil = performance.now() + 750;
      if (!frame) frame = requestAnimationFrame(render);
    }
    const observer = new ResizeObserver(schedule);
    [root, stack, ...photos].forEach(el => observer.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    stack.addEventListener("pointermove", schedule, { passive: true });
    stack.addEventListener("pointerout", schedule);
    stack.addEventListener("click", schedule);
    motion.addEventListener("change", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      stack.removeEventListener("pointermove", schedule);
      stack.removeEventListener("pointerout", schedule);
      stack.removeEventListener("click", schedule);
      motion.removeEventListener("change", schedule);
      delete root.dataset.journey;
      glass.hidden = true;
    };
  }, []);

  return (
    <div ref={scene}>
      {children}
      <div ref={lens} className="rs-journey-lens" hidden aria-hidden="true">
        <div className="rs-journey-glass">
          <div className="rs-journey-frame rs-journey-top"><div className="rs-journey-sample" /></div>
          <div className="rs-journey-frame rs-journey-bottom"><div className="rs-journey-sample" /></div>
        </div>
        <i className="rs-journey-pupil" />
      </div>
    </div>
  );
}
