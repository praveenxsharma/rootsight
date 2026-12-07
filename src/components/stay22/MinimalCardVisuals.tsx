"use client";

import React, { useState } from "react";
import Image from "next/image";

interface XRayHotspot {
  x: number; // % from left
  y: number; // % from top
  code: string;
  detail: string;
}

interface OpticalXRayPhotoProps {
  imageSrc: string;
  imageAlt: string;
  maskVariant: "yellow" | "dark";
  focus: number;
  hotspots: XRayHotspot[];
}

function OpticalXRayPhoto({
  imageSrc,
  imageAlt,
  maskVariant,
  focus,
  hotspots,
}: OpticalXRayPhotoProps) {
  const [offset, setOffset] = useState(0);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const selected = hotspots[(focus + offset) % hotspots.length];
  const lensPos = pointer ?? selected;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(92, Math.max(8, (event.clientX - rect.left) / rect.width * 100));
    const y = Math.min(90, Math.max(10, (event.clientY - rect.top) / rect.height * 100));
    setPointer({ x, y });
  };

  // Find closest hotspot to the current lens center for live optical readout
  let closest = hotspots[0];
  let bestDist = Infinity;
  for (const h of hotspots) {
    const d = Math.hypot(h.x - lensPos.x, h.y - lensPos.y);
    if (d < bestDist) {
      bestDist = d;
      closest = h;
    }
  }

  const isYellow = maskVariant === "yellow";

  return (
    <div
      data-guided={pointer === null}
      onPointerLeave={() => setPointer(null)}
      onPointerMove={handlePointerMove}
      className={`rs-optical-photo relative w-full h-[320px] sm:h-[360px] rounded-[24px] md:rounded-[30px] overflow-hidden shadow-2xl group cursor-crosshair select-none ${
        isYellow
          ? "bg-[#ffb200] border-2 border-black/5"
          : "bg-[#2a2626] border-2 border-white/10"
      }`}
    >
      {/* Layer 1: Authentic Real DSLR Photography (Warm Editorial Base) */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />

      {/* Subtle warm editorial film vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 48%, rgba(16,13,13,0.45) 100%)",
        }}
      />

      {/* Layer 2: Hidden Optical X-Ray Blueprint (Revealed ONLY inside circular glass loupe) */}
      <div
        className="rs-lens-window pointer-events-none absolute inset-0"
        style={{
          clipPath: `circle(78px at ${lensPos.x}% ${lensPos.y}%)`,
        }}
      >
        {/* High-contrast monochrome-gold X-ray treatment of the exact same real photo */}
        <Image
          src={imageSrc}
          alt=""
          fill
          aria-hidden="true"
          className="object-cover scale-[1.06] contrast-150 brightness-75 grayscale"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />

        {/* Amber optical glass tint + precision reticle grid */}
        <div
          className="absolute inset-0 mix-blend-color"
          style={{ backgroundColor: "#ffb200" }}
        />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,178,0,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,178,0,0.6) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <polyline points={hotspots.map(({ x, y }) => `${x},${y}`).join(" ")}
            fill="none" stroke="#ffe4a6" strokeWidth="1.5" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* Hidden signal markers revealed only under the glass */}
        {hotspots.map((spot) => (
          <div
            key={spot.code}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffb200] ring-4 ring-[#ffb200]/30 shadow-md" />
            <span className="mt-1 px-1.5 py-0.5 rounded bg-black/85 text-[#ffb200] font-mono text-[9px] font-bold tracking-wider whitespace-nowrap border border-[#ffb200]/40">
              {spot.code}
            </span>
          </div>
        ))}
      </div>

      {/* Layer 3: Physical Optical Glass Loupe Ring & Precision Crosshair */}
      <div
        aria-hidden="true"
        style={{
          left: `${lensPos.x}%`,
          top: `${lensPos.y}%`,
        }}
        className="rs-lens-ring pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[156px] h-[156px] rounded-full border-[1.5px] border-[#ffb200]/90 shadow-[0_0_32px_rgba(255,178,0,0.35),inset_0_0_24px_rgba(255,178,0,0.18)] flex items-center justify-center"
      >
        <i key={closest.code} className="rs-focus-dial" />
        {/* Minimal Leica-style optical tick crosshairs */}
        <span className="w-3 h-[1px] bg-[#ffb200]/80" />
        <span className="absolute h-3 w-[1px] bg-[#ffb200]/80" />
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#161313]/90 backdrop-blur-md border border-[#ffb200]/40 text-[9px] font-mono font-bold text-[#ffb200] whitespace-nowrap shadow-md">
          {closest.detail}
        </span>
      </div>

      {/* Layer 4: Signature Stay22 Organic Sculpted Cutout Mask Overlay (Desktop) */}
      {isYellow ? (
        <svg
          className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none text-[#ffb200]"
          viewBox="0 0 682 582"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M137.241 0.000114441C134.887 1.41299 132.531 2.8503 130.176 4.31554C40.2492 60.2626 -15.6004 133.022 5.43164 166.828C20.6958 191.362 72.2582 188.636 133.768 163.91C35.6756 259.162 -3.41151 381.761 46.1914 473.31C111.602 594.032 306.467 615.045 481.435 520.243C579.039 467.359 649.833 389.606 682 310.23V645H0V0.000114441H137.241ZM682 134.187C708.647 186.704 706.834 248.95 682 310.23V134.187ZM682 134.187C681.289 132.785 680.557 131.391 679.806 130.003C619.883 19.4093 451.318 -7.50425 288.935 61.6437C310.311 39.7803 325.266 18.3677 331.809 0.000114441H682V134.187ZM137.241 0.000114441C224.768 -52.5341 310.602 -68.6944 331.084 -35.7743C336.896 -26.4318 336.836 -14.115 331.809 0.000114441H137.241Z"
            fill="currentColor"
          />
        </svg>
      ) : (
        <svg
          className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none text-[#2a2626]"
          viewBox="0 0 682 645"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M601.856 -0.000289917C536.833 23.1001 464.439 56.0825 390.16 97.6013C387.208 99.2513 383.771 95.2169 385.753 92.4772C401.708 70.4342 407.55 50.9922 399.89 38.2185C382.255 8.81395 299.752 25.8821 215.614 76.3415C131.477 126.801 77.5648 191.544 95.1992 220.949C105.818 238.655 139.956 239.509 183.809 226.371C187.102 225.384 189.627 230.113 186.929 232.243C52.9139 338 -22.4091 441.329 7.52539 492.332C39.4865 546.787 182.031 525.564 354.5 448.535C357.819 447.053 360.889 452.148 358.035 454.399C269.699 524.057 219.952 591.611 239.353 624.666C266.168 670.353 414.927 632.838 571.616 540.874C612.36 516.96 649.627 491.718 682 466.655V645H0V-0.000289917H601.856ZM682 283.827C745.887 266.617 792.826 267.87 806.773 291.633C826.616 325.441 774.126 395.331 682 466.655V283.827ZM682 283.827C663.851 288.716 644.334 295.095 623.817 302.872C620.422 304.159 617.638 298.901 620.606 296.809C642.203 281.597 662.713 266.286 682 251.03V283.827ZM601.856 -0.000289917C732.893 -46.5526 833.998 -52.9645 860.287 -8.17314C890.138 42.6876 815.316 145.581 682 251.03V-0.000289917H601.856Z"
            fill="currentColor"
          />
        </svg>
      )}

      <button type="button" aria-label={`Inspect next detail in ${imageAlt.toLowerCase()}`}
        onPointerMove={event => event.stopPropagation()}
        onPointerEnter={() => setPointer(null)}
        onClick={() => { setPointer(null); setOffset(value => (value + 1) % hotspots.length); }}
        className="absolute bottom-3 left-3 sm:left-auto sm:right-3 z-20 rounded-full border border-white/25 bg-[#161313]/90 px-3 py-2 text-xs font-medium text-white hover:border-[#ffb200] focus-visible:outline-2 focus-visible:outline-[#ffb200] cursor-pointer">
        Next detail <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

/**
 * Card 1 Visual: Authentic warm workspace photo (smartphone + MacBook)
 * with interactive optical X-ray loupe revealing app data-flow & OSINT traces.
 */
export function MalwareOsintLiveVisual({ focus }: { focus: number }) {
  return (
    <OpticalXRayPhoto
      imageSrc="/images/desk-studio-real.jpg"
      imageAlt="Mobile device and laptop under inspection"
      maskVariant="yellow"
      focus={focus}
      hotspots={[
        { x: 60, y: 74, code: "DYNAMIC_EXFIL", detail: "SMS → 185.220.xx.41" },
        { x: 43, y: 54, code: "STATIC_DEX", detail: "OBFUSCATED LOADER" },
        { x: 49, y: 24, code: "OSINT_GRAPH", detail: "5 LINKED ENTITIES" },
      ]}
    />
  );
}

/**
 * Card 2 Visual: Authentic real datacenter fiber-optic rack photography
 * with interactive optical X-ray loupe revealing LLM automation & VAPT verification.
 */
export function LlmVaptLiveVisual({ focus }: { focus: number }) {
  return (
    <OpticalXRayPhoto
      imageSrc="/images/tech-datacenter-radar.jpg"
      imageAlt="Enterprise server infrastructure and fiber cables"
      maskVariant="dark"
      focus={focus}
      hotspots={[
        { x: 32, y: 46, code: "VAPT_MANUAL", detail: "ZERO EXPLOIT PATH" },
        { x: 64, y: 42, code: "LLM_AGENT", detail: "WORKFLOW AUTO • 14S" },
        { x: 50, y: 72, code: "ON_PREM_TLS", detail: "100% PRIVATE DATA" },
      ]}
    />
  );
}
