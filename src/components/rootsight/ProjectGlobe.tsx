"use client";

import { useEffect, useRef } from "react";
import { products } from "@/data/marketing";

const bandHeight = .31;
const spacing = .0065;
const columns = Math.round(Math.PI * 2 / spacing);
const rows = 42;

// Read each title once as a dot matrix. As the visitor scrolls we rotate
// the lettering in longitude, leaving the projected grid in place.
function lettering(text: string) {
  const mask = document.createElement("canvas");
  mask.width = columns;
  mask.height = rows;
  const ctx = mask.getContext("2d")!;
  ctx.font = "bold 30px Arial, sans-serif";
  ctx.fillText(text, 0, 32, columns * .169);
  const pixels = ctx.getImageData(0, 0, columns, rows).data;
  const cutouts: number[][] = [];
  for (let y = 0; y < rows; y++) {
    const line = [];
    for (let x = 0; x < columns; x++) {
      if (pixels[(y * columns + x) * 4 + 3] > 96) line.push(x);
    }
    cutouts.push(line);
  }
  return cutouts;
}

function project(width: number, height: number) {
  const base = document.createElement("canvas");
  base.width = width;
  base.height = height;
  const ctx = base.getContext("2d")!;
  const r = width / 2;
  const tilt = .27;
  const bands = [];
  const dot = r * spacing * .29;
  // Rasterise the fixed dots in a single upload instead of issuing a draw
  // call for each point on the sphere.
  const pixels = ctx.createImageData(width, height);
  const rgba = pixels.data;
  const sinTilt = Math.sin(tilt), cosTilt = Math.cos(tilt);
  const longitudes = Array.from({length:columns}, (_,col) => {
    const angle = (col / columns - .5) * Math.PI * 2;
    return {sin: Math.sin(angle), cos: Math.cos(angle)};
  });
  for (let i = -1; i <= products.length; i++) {
    const label = products[(i + products.length) % products.length].name;
    const letters = lettering(label);
    const grid = [];
    for (let row = 0; row < rows; row++) {
      const lat = -.84 + i * bandHeight + (row - rows / 2) * spacing;
      const sin = Math.sin(lat), cos = Math.cos(lat);
      const points = new Float32Array(columns * 2).fill(-1);
      for (let col = 0; col < columns; col++) {
        const lon = longitudes[col];
        const z = cos * lon.cos;
        const depth = z * cosTilt + sin * sinTilt;
        if (depth <= 0) continue;
        const x = r + r * cos * lon.sin;
        const y = r + r * (sin * cosTilt - z * sinTilt);
        if (y > height + dot) continue;
        points[col*2] = x;
        points[col*2+1] = y;
        const opacity = 110 + depth * 145;
        for (let py = Math.max(0, Math.floor(y-dot)); py < y+dot && py < height; py++) {
          for (let px = Math.max(0, Math.floor(x-dot)); px < x+dot && px < width; px++) {
            const distance = Math.sqrt((px+.5-x)**2 + (py+.5-y)**2);
            const coverage = Math.min(1, dot+.5-distance);
            if (coverage <= 0) continue;
            const j = (py*width+px)*4;
            rgba[j] = 241;
            rgba[j+1] = 247;
            rgba[j+2] = 245;
            rgba[j+3] = Math.max(rgba[j+3],coverage*opacity);
          }
        }
      }
      grid.push(points);
    }
    bands.push({letters, grid});
  }
  ctx.putImageData(pixels,0,0);
  return {base, bands, dot};
}

export function ProjectGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scene: ReturnType<typeof project> | undefined;
    let visible = false;
    let frame = 0;
    let last = -1;

    const draw = () => {
      frame = 0;
      if (!visible) return;
      const rect = el.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio, 2, 1850 / rect.width);
      const w = Math.round(rect.width * scale), h = Math.round(rect.height * scale);
      if (!w || !h) return;
      if (!scene || el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        scene = project(w,h);
        last = -1;
      }
      const phase = reduced.matches ? .5 : Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      const turn = Math.round(phase * 220);
      if (turn === last) return;
      last = turn;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(scene.base, 0, 0);
      ctx.fillStyle = "#080a0a";
      const pad = scene.dot * 1.45;
      scene.bands.forEach(({letters, grid}, i) => {
        const start = Math.round(columns * .5) + (rect.width < 980 ? 60 : 106) - turn + (i % 3) * 9;
        for (let y = 0; y < rows; y++) {
          const points = grid[y];
          for (const col of letters[y]) {
            const x = points[(col + start) * 2];
            if (x >= 0) ctx.fillRect(x-pad, points[(col + start)*2+1]-pad, pad*2, pad*2);
          }
        }
      });
    };
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, {rootMargin:"200px"});
    const resize = new ResizeObserver(schedule);
    resize.observe(el);
    observer.observe(el);
    reduced.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, {passive:true});
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);
  return <canvas className="project-globe" aria-hidden="true" ref={canvas}/>;
}
