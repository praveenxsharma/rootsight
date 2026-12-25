/** The original signal plate, now a same-origin static SVG instead of inline paths. */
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
      <img
        src="/images/rootsight-signal-atlas.svg"
        width={480}
        height={310}
        alt=""
        fetchPriority="high"
      />
      <figcaption>
        <span>Contour projection</span>
        <span>Plate A / 01</span>
      </figcaption>
    </figure>
  );
}
