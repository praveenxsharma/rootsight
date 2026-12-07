"use client";

import { useEffect, useRef } from "react";

export interface FaqEntry {
  topic: string;
  question: string;
  answer: string;
  photo: string;
}

interface Props {
  entries: FaqEntry[];
  active: number;
  onSelect: (index: number) => void;
  onReady: (ready: boolean) => void;
}

export function FaqRotor({ entries, active, onSelect, onReady }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const controls = useRef<{ select: (index: number) => void } | null>(null);
  const current = useRef(active);

  useEffect(() => {
    current.current = active;
    controls.current?.select(active);
  }, [active]);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;
    let visible = false;
    let starting = false;
    let invalidate: (() => void) | undefined;
    let cleanup: (() => void) | undefined;

    async function start(host: HTMLDivElement) {
      const { createFaqRotor } = await import("./createFaqRotor");
      if (disposed) return;
      const rotor = createFaqRotor(host, entries, current.current, onSelect,
        () => visible && !disposed, onReady);
      controls.current = rotor;
      invalidate = rotor.render;
      cleanup = rotor.dispose;
      rotor.render();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      if (!starting) {
        starting = true;
        start(el).catch(() => { if (!disposed) onReady(false); });
      } else invalidate?.();
    }, { rootMargin: "120px" });
    observer.observe(el);
    return () => {
      disposed = true;
      observer.disconnect();
      controls.current = null;
      cleanup?.();
    };
  }, [entries, onSelect, onReady]);

  return <div className="rs-rotor-canvas" ref={mount} aria-hidden="true" />;
}
