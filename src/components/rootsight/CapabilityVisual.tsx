import { Binary, Fingerprint, ShieldCheck, Workflow } from "lucide-react";
import styles from "./rootsight.module.css";

export function CapabilityVisual({ kind }: { kind: number }) {
  return (
    <div className={`${styles.capabilityVisual} ${styles[`visual${kind}`]}`} aria-hidden="true">
      <div className={styles.visualGrid} />
      {kind === 0 && (
        <div className={styles.chipScene}>
          <div className={styles.chipBase} /><div className={styles.chipBase} />
          <div className={styles.chip}><Binary size={36} strokeWidth={1.1} /><span>ROOT / ANALYZE</span><i /></div>
          <div className={styles.scanBeam} />
        </div>
      )}
      {kind === 1 && (
        <div className={styles.networkScene}>
          <svg viewBox="0 0 280 200" fill="none">
            <path d="M140 100L48 55M140 100L235 43M140 100L234 151M140 100L68 163M48 55L235 43L234 151L68 163Z" stroke="currentColor" strokeWidth="0.8" />
            <path d="M48 55L234 151M68 163L235 43" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
            {[[48, 55], [235, 43], [234, 151], [68, 163]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r="15" fill="#e7ebe1" stroke="currentColor" strokeWidth="0.7" /><circle cx={cx} cy={cy} r="3" fill="currentColor" /></g>)}
          </svg>
          <div className={styles.networkCore}><Fingerprint size={36} strokeWidth={1} /></div>
        </div>
      )}
      {kind === 2 && (
        <div className={styles.stackScene}>
          {[0, 1, 2].map(i => <div className={styles.stackLayer} key={i} style={{ "--layer": i } as React.CSSProperties}>{i === 2 ? <Workflow size={36} strokeWidth={1.2} /> : <span />}</div>)}
        </div>
      )}
      {kind === 3 && (
        <div className={styles.shieldScene}>
          <div className={styles.shieldOrbit} /><div className={styles.shieldOrbit} />
          <div className={styles.shieldCore}><ShieldCheck size={59} strokeWidth={1.05} /></div>
          <span className={styles.orbitDot} />
        </div>
      )}
      <span className={styles.visualCoordinate}>R / 0{kind + 1}</span>
      <span className={styles.visualPlus}>+</span>
    </div>
  );
}
