"use client";

import { useEffect, useRef } from "react";

// Sample the site's own mark. Keep the dot positions in the original artwork coordinates.
function sampleMark(wordmark: boolean) {
  const mask = document.createElement("canvas");
  mask.width = wordmark ? 760 : 240;
  mask.height = wordmark ? 164 : 230;
  const brush = mask.getContext("2d")!;
  brush.fillStyle = brush.strokeStyle = "white";
  if (wordmark) {
    brush.font = "700 138px Arial";
    brush.textBaseline = "middle";
    brush.fillText("Rootsight", 4, 76, 752);
  } else {
    brush.lineWidth = 7;
    brush.strokeRect(28, 28, 56, 56);
    brush.strokeRect(56, 56, 144, 144);
    brush.fillRect(56, 56, 28, 28);
    brush.fill(new Path2D("M72 133H85L99 166L120 93H185L179 102H126L103 176H94L79 141H72Z"));
    brush.fill(new Path2D("M126 116Q126 110 132 110H144L177 122L173 132L141 121H132Q126 121 126 116"));
    brush.lineWidth = 12;
    brush.stroke(new Path2D("M134 136A20 20 0 1 0 170 144"));
  }
  const pixels = brush.getImageData(0, 0, mask.width, mask.height).data;
  const points = [];
  const spacing = wordmark ? 2.6 : 2.4;
  const bounds = brush.measureText("Rootsight");
  const center = wordmark ? Math.min(752, bounds.width) / 2 + 4 : 114;
  for (let y = 0; y < mask.height; y += spacing) {
    for (let x = 0; x < mask.width; x += spacing) {
      if (pixels[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3] < 70) continue;
      const seed = (Math.sin(x * 73.1 + y * 39.7) + 1) / 2;
      points.push({x: x - center, y: y - mask.height / 2, seed});
    }
  }
  return {points, span: center * 2};
}

// A fixed layer holds the field lines. Only the short travelling strokes move.
function drawField(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const end = width * .91;
  const center = height * .5;
  const glow = ctx.createRadialGradient(end, center, 0, end, center, width * .24);
  glow.addColorStop(0, "#60deb847");
  glow.addColorStop(1, "#328f7200");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const paths = [];
  for (let i = 0; i <= 72; i++) {
    const offset = (i / 72 - .5) * height * 2.15;
    const curve = (u: number) => center + offset * (1 - u) ** 1.6
      + Math.sin(u * Math.PI * 1.4 + i * .06) * height * .08 * (1 - u);
    ctx.beginPath();
    for (let j = 0; j <= 48; j++) ctx.lineTo(end * j / 48, curve(j / 48));
    ctx.strokeStyle = i % 6 ? "#25463b80" : "#345e5090";
    ctx.lineWidth = .7;
    ctx.stroke();
    if (i % 2) paths.push({curve, phase: i * .618, speed: .05 + (i % 5) * .009});
  }
  ctx.beginPath();
  ctx.arc(end, center, 6, 0, 2 * Math.PI);
  ctx.fillStyle = "#112920";
  ctx.fill();
  ctx.strokeStyle = "#88cfb1";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(end, center, 2, 0, 2 * Math.PI);
  ctx.fillStyle = "#bdffe2";
  ctx.fill();
  return paths;
}

export function ParticleField({wordmark = false, paused = false}: {wordmark?: boolean; paused?: boolean}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const background = useRef<HTMLCanvasElement>(null);
  const pause = useRef<(paused: boolean) => void>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const backdrop = background.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let mark: ReturnType<typeof sampleMark> | undefined;
    let trails: ReturnType<typeof drawField> = [];
    let width = 0, height = 0, frame = 0, time = 0, last = 0;
    let visible = false, stopped = false;
    let mx = -9999, my = -9999;
    let scale = 1;
    const colors = ["#6a9988", "#98c5b3", "#d7f6e8", "#4fbc9d", "#9debc8"];
    let dots: Path2D[] = [];
    let hover: { x: number; y: number; paths: Path2D[] } | undefined;

    // The entrance and pointer temporarily displace dots. Resting frames reuse five paths.
    function buildDots(x = -9999, y = -9999, entrance = 1) {
      const groups = colors.map(() => new Path2D());
      const radius = Math.max(.55 / scale, wordmark ? .94 : .79);
      for (const p of mark!.points) {
        const dx = p.x - x, dy = p.y - y;
        const d2 = (dx * dx + dy * dy) * scale * scale;
        const d = d2 < 78 * 78 ? Math.sqrt(d2) : 0;
        const shift = d ? (1 - d / 78) ** 2 * 23 / d : 0;
        const spread = entrance < 1 ? Math.max(0, 1 - entrance * 1.4 + p.seed * .4) ** 3 : 0;
        const px = p.x + dx * shift + spread * (110 - p.x + p.seed * 30);
        const py = p.y + dy * shift + spread * ((p.seed - .5) * 150 - p.y * .6);
        const path = groups[Math.min(colors.length - 1, Math.floor(p.seed * colors.length))];
        path.moveTo(px + radius, py);
        path.arc(px, py, radius, 0, Math.PI * 2);
      }
      return groups;
    }

    function paint() {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const t = motion.matches ? 0 : time;
      const end = width * .91;
      ctx.lineWidth = .9;
      ctx.strokeStyle = "#508774";
      ctx.fillStyle = "#a2e7cb";
      for (const {curve, phase, speed} of trails) {
        const u = (phase + t * speed) % 1;
        if (u * end > end - 7) continue;
        const tail = Math.max(0, u - .04);
        const y = curve(u);
        ctx.beginPath();
        ctx.moveTo(tail * end, curve(tail));
        ctx.lineTo(u * end, y);
        ctx.stroke();
        ctx.fillRect(u * end - 1, y - 1, 2, 2);
      }

      const cx = width * (wordmark ? .5 : .43), cy = height * .5;
      const tilt = wordmark ? 0 : Math.sin(t * .42) * .038;
      const stretch = wordmark ? 1 : .98 + .02 * Math.sin(t * .38);
      const x = (mx - cx) / (scale * stretch);
      const y = (my - cy) / scale - x * tilt;
      const near = !motion.matches && Math.abs(x) < mark!.span / 2 + 78 / scale
        && Math.abs(y) < 115 + 78 / scale;
      if (!near) hover = undefined;
      else if (!hover || Math.abs(x - hover.x) * scale > 1 || Math.abs(y - hover.y) * scale > 1) {
        hover = { x, y, paths: buildDots(x, y) };
      }
      const paths = !wordmark && !motion.matches && t < .95
        ? buildDots(x, y, t / .95) : hover?.paths ?? dots;
      ctx.save();
      ctx.transform(scale * stretch, scale * tilt, 0, scale, cx, cy);
      for (let i = 0; i < colors.length; i++) {
        ctx.fillStyle = colors[i];
        ctx.fill(paths[i]);
      }
      ctx.restore();
    }

    function tick(now: number) {
      frame = 0;
      if (last) time += Math.min(.05, (now - last) / 1000);
      last = now;
      paint();
      if (!wordmark) frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = last = 0;
      if (!visible || document.hidden || stopped) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2200000 / (w * h)));
      const pixels = Math.round(w * ratio), rows = Math.round(h * ratio);
      if (w !== width || h !== height || pixels !== canvas.width || rows !== canvas.height) {
        width = w;
        height = h;
        mark ??= sampleMark(wordmark);
        scale = wordmark ? Math.min(w * .985 / mark.span, h / 140) : Math.min(w * .67 / 180, h * .54 / 180);
        dots = buildDots();
        hover = undefined;
        canvas.width = pixels;
        canvas.height = rows;
        ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
        if (backdrop) {
          backdrop.width = pixels;
          backdrop.height = rows;
          const field = backdrop.getContext("2d");
          if (field) {
            field.scale(ratio, ratio);
            trails = drawField(field, w, h);
          }
        }
      }
      if (motion.matches) time = 1;
      if (motion.matches || wordmark) paint();
      else frame = requestAnimationFrame(tick);
    }

    pause.current = value => { stopped = value; sync(); };
    const resize = new ResizeObserver(sync);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    function pointer(event: PointerEvent) {
      if (motion.matches || stopped || event.pointerType === "touch") return;
      const leave = event.type === "pointerleave";
      mx = leave ? -9999 : event.offsetX;
      my = leave ? -9999 : event.offsetY;
      if (wordmark && visible && !frame) frame = requestAnimationFrame(tick);
    }
    resize.observe(canvas);
    view.observe(canvas);
    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerleave", pointer);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      pause.current = null;
      resize.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", pointer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [wordmark]);

  useEffect(() => { pause.current?.(paused); }, [paused]);
  return <>
    {!wordmark && <canvas className="rs-hero-lines" aria-hidden="true" ref={background} />}
    <canvas className={wordmark ? "rs-word-field" : "rs-hero-field"} aria-hidden="true" ref={ref} />
  </>;
}
