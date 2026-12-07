"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { RootsightLogo } from "@/components/RootsightLogo";

const columns = 216;
const rows = 94;
const clamp = (value: number) => Math.max(0, Math.min(1, value));
function smooth(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

// Both the photograph and the brand mark are sampled on the same plate.
// Changing the scroll position only redraws the lines. Pixel reads happen on resize.
function samplePlate(image: HTMLImageElement, logo: HTMLImageElement, width: number, height: number) {
  const buffer = document.createElement("canvas");
  buffer.width = columns;
  buffer.height = rows;
  const ctx = buffer.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const photoWidth = image.naturalWidth * cover / width * columns;
  const photoHeight = image.naturalHeight * cover / height * rows;
  ctx.drawImage(image, (columns - photoWidth) / 2, (rows - photoHeight) / 2, photoWidth, photoHeight);
  const photo = ctx.getImageData(0, 0, columns, rows).data;
  const luminance = Float32Array.from({ length: rows * columns }, (_, i) =>
    (photo[i * 4] * .21 + photo[i * 4 + 1] * .72 + photo[i * 4 + 2] * .07) / 255);

  ctx.clearRect(0, 0, columns, rows);
  const size = Math.min(height * .94, width * .68);
  const markWidth = size / width * columns;
  const markHeight = size / height * rows;
  ctx.drawImage(logo, columns * .53 - markWidth / 2, rows * .53 - markHeight / 2, markWidth, markHeight);
  const mark = ctx.getImageData(0, 0, columns, rows).data;
  const relief = Float32Array.from({ length: rows * columns }, (_, i) => mark[i * 4 + 3] / 255);
  return { luminance, relief };
}

export function RackEngraving() {
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const mark = useRef<SVGSVGElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = stage.current;
    const image = photo.current;
    const svg = mark.current;
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!frame || !image || !svg || !canvas || !ctx) return;

    const logo = new window.Image();
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let plate: ReturnType<typeof samplePlate>;
    let width = 0, height = 0, pending = 0;
    let sampledSource = "";
    let visible = false;

    const draw = () => {
      pending = 0;
      if (!plate || !visible) return;
      const { luminance, relief } = plate;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = preference.matches ? 1 : smooth((vh * .87 - rect.top - rect.height * .43) / (vh * .65));
      const cut = progress * 1.42 - .16;
      const stepX = width / (columns - 1);
      const stepY = height / (rows - 1);
      const depth = Math.min(29, height * .082);
      ctx.clearRect(0, 0, width, height);
      // The soft edge keeps the untouched photo registered against its engraved scanlines.
      frame.style.setProperty("--rs-print-cut", `${cut * 100}%`);
      const lastCol = Math.min(columns - 1, Math.floor((cut + .014) * (columns - 1)));
      const developing = new Float32Array(columns);
      const crest = new Float32Array(columns);
      for (let col = 0; col <= lastCol; col++) {
        const behind = cut - col / (columns - 1);
        developing[col] = smooth(behind / .23);
        crest[col] = Math.exp(-((behind - .035) ** 2) / .003);
      }
      for (let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        const baseline = row * stepY;
        const lines = new Path2D();
        const highlights = new Path2D();
        let prevX = 0, prevY = baseline;
        const amplitude = Math.sin(v * Math.PI);
        for (let col = 0; col <= lastCol; col++) {
          const develop = developing[col];
          const i = row * columns + col;
          const value = luminance[i] * (1 - develop) + relief[i] * develop;
          // Each line rises over the solid strokes and bends diagonally at their edges.
          const fold = crest[col] * amplitude;
          const x = col * stepX + value * depth * .38;
          const y = baseline - value * depth - fold * depth * .52;
          if (col === 0) lines.moveTo(x, y);
          else {
            lines.lineTo(x, y);
            if (value > .23 || fold > .76) {
              highlights.moveTo(prevX, prevY);
              highlights.lineTo(x, y);
            }
          }
          prevX = x;
          prevY = y;
        }
        ctx.strokeStyle = row % 5 === 0 ? "#a19077" : "#675d50";
        ctx.lineWidth = .72;
        ctx.stroke(lines);
        ctx.strokeStyle = row % 4 === 0 ? "#fff0d5" : "#dfb781";
        ctx.lineWidth = 1.24;
        ctx.stroke(highlights);
      }
      // A single hairline marks the exposure front and leaves with it.
      if (cut > 0 && cut < 1) {
        const x = cut * width;
        const light = ctx.createLinearGradient(0, 0, 0, height);
        light.addColorStop(0, "transparent");
        light.addColorStop(.35, "#e9b376");
        light.addColorStop(.55, "#fff1d4");
        light.addColorStop(1, "transparent");
        ctx.fillStyle = light;
        ctx.fillRect(x, 0, 1, height);
      }
      frame.dataset.ready = "true";
    };
    const schedule = () => {
      if (visible && !pending) pending = requestAnimationFrame(draw);
    };
    const prepare = () => {
      if (!visible || !image.naturalWidth || !logo.naturalWidth) return;
      if (plate && frame.clientWidth === width && frame.clientHeight === height && image.currentSrc === sampledSource) {
        schedule();
        return;
      }
      width = frame.clientWidth;
      height = frame.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      plate = samplePlate(image, logo, width, height);
      sampledSource = image.currentSrc;
      const depth = Math.min(29, height * .082);
      frame.style.setProperty("--rs-mark-size", `${Math.min(height * .94, width * .68)}px`);
      frame.style.setProperty("--rs-raise-x", `${depth * .38}px`);
      frame.style.setProperty("--rs-raise-y", `${-depth}px`);
      schedule();
    };
    const exposure = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) prepare();
    }, { rootMargin: "80px" });
    const resize = new ResizeObserver(prepare);
    resize.observe(frame);
    exposure.observe(frame);
    logo.onload = prepare;
    // Render the existing SVG as our height map, keeping the engraving tied to the brand asset.
    logo.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    image.addEventListener("load", prepare);
    const onScroll = () => { if (!preference.matches) schedule(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    preference.addEventListener("change", schedule);
    return () => {
      exposure.disconnect();
      resize.disconnect();
      cancelAnimationFrame(pending);
      logo.onload = null;
      image.removeEventListener("load", prepare);
      window.removeEventListener("scroll", onScroll);
      preference.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className="rs-engraving" ref={stage} aria-hidden="true">
      <Image ref={photo} className="rs-engraving-photo" src="/images/tech-datacenter-radar.jpg"
        alt="" fill sizes="(max-width: 767px) 100vw, 62vw" />
      <div className="rs-engraving-brand"><RootsightLogo ref={mark} size={240} color="#edd5b1" accentColor="#edd5b1" /></div>
      <canvas ref={surface} />
    </div>
  );
}
