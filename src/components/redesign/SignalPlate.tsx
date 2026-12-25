/** Original deterministic vector linework. No texture download, WebGL or client script. */
function trace(f: (t: number) => [number, number], count = 116) {
  return Array.from({ length: count + 1 }, (_, i) => {
    const [x, y] = f(i / count);
    return (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
  }).join("");
}
function sample(u: number, v: number): [number, number] {
  const a = 2 * Math.PI * u,
    b = 2 * Math.PI * v,
    r = 109 + 38 * Math.cos(b) + 6 * Math.sin(3 * a + b),
    z = 33 * Math.sin(b) + 22 * Math.sin(2 * a + 0.6);
  const x = r * Math.cos(a),
    y = r * Math.sin(a);
  return [244 + x * 0.96 + y * 0.27, 158 - x * 0.2 + y * 0.52 - z * 0.95];
}
export function SignalPlate() {
  return (
    <figure
      className="dr-plate"
      aria-label="Decorative signal study in layered contour lines"
    >
      <div>
        <span>Fig. 01 — Signal study</span>
        <span>RS / ATLAS</span>
      </div>
      <svg
        viewBox="0 0 480 310"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern
            id="dr-grid"
            width="23"
            height="23"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M23 0H0V23"
              stroke="#527166"
              opacity=".26"
              strokeWidth=".8"
            />
          </pattern>
          <linearGradient id="dr-wave" x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="#40856d" />
            <stop offset=".45" stopColor="#bdf8a5" />
            <stop offset="1" stopColor="#80a9a2" />
          </linearGradient>
        </defs>
        <rect width="480" height="310" fill="url(#dr-grid)" />
        <path
          d="M12 15h10m-5-5v10m441 280h10m-5-5v10M12 300h10m-5-5v10m441-290h10m-5-5v10"
          stroke="#c4d1b6"
        />
        <g stroke="url(#dr-wave)">
          {Array.from({ length: 46 }, (_, i) => (
            <path
              key={i}
              d={trace((t) => sample(t, i / 46))}
              strokeWidth={i % 6 === 0 ? 1.05 : 0.6}
              opacity={i < 24 ? 0.88 : 0.51}
            />
          ))}
          {Array.from({ length: 82 }, (_, i) => (
            <path
              key={i}
              d={trace((t) => sample(i / 82, t), 42)}
              strokeWidth=".5"
              opacity=".55"
            />
          ))}
        </g>
        <g stroke="#9cbd9b" strokeWidth=".8">
          <path d="M122 202l-22 26H53m284-128 20-28h63" strokeDasharray="2 3" />
          <circle cx="122" cy="202" r="3" />
          <circle cx="337" cy="100" r="3" />
        </g>
      </svg>
      <figcaption>
        <span>Contour projection</span>
        <span>Plate A / 01</span>
      </figcaption>
    </figure>
  );
}
