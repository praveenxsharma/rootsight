"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Rotate3D } from "lucide-react";

export function FooterTicket({ front, back, children }: {
  front: ReactNode;
  back: ReactNode;
  children: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.arrived = "true";
      observer.disconnect();
    }, { threshold: .16 });
    observer.observe(el);

    let frame = 0, x = .5, y = .5;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !motion.matches) return;
      const bounds = el!.getBoundingClientRect();
      x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el!.style.setProperty("--ticket-pitch", `${(0.5 - y) * 8}deg`);
        el!.style.setProperty("--ticket-yaw", `${(x - 0.5) * 4}deg`);
        el!.style.setProperty("--foil-x", `${x * 100}%`);
        el!.style.setProperty("--foil-y", `${y * 100}%`);
        el!.dataset.lit = "true";
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete el!.dataset.lit;
      for (const key of ["--ticket-pitch", "--ticket-yaw", "--foil-x", "--foil-y"]) el!.style.removeProperty(key);
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <>
      <div ref={stage} className="rs-ticket-stage" data-flipped={flipped} id="rs-contact-card">
        <div className="rs-ticket-arrival">
          <div className="rs-ticket-tilt">
            <div className="rs-ticket-flipper">
              <div className="rs-ticket-side rs-ticket-obverse" inert={flipped} aria-hidden={flipped}>{front}</div>
              <div className="rs-ticket-edge rs-ticket-edge-top" aria-hidden="true" />
              <div className="rs-ticket-edge rs-ticket-edge-bottom" aria-hidden="true" />
              <div className="rs-ticket-side rs-ticket-reverse" inert={!flipped} aria-hidden={!flipped}>{back}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="rs-ticket-utilities">
        <button className="rs-ticket-flip" type="button" aria-pressed={flipped} aria-controls="rs-contact-card"
          onClick={() => setFlipped(value => !value)}>
          Flip card <Rotate3D aria-hidden="true" />
        </button>
        {children}
      </div>
    </>
  );
}
