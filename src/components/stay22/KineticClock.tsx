"use client";

import { useEffect, useRef, useState } from "react";
import { Layers3 } from "lucide-react";
import "./clock.css";

const indiaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});

export function KineticClock() {
  const host = useRef<HTMLElement>(null);
  const [reading, setReading] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let visible = false;
    let timer: number | undefined;
    const tick = () => setReading(indiaTime.format(new Date()));
    const sync = () => {
      window.clearInterval(timer);
      if (visible && !document.hidden) {
        tick();
        timer = window.setInterval(tick, 1000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const [h = 0, m = 0, s = 0] = reading.split(":").map(Number);
  const angles = [(h % 12 + m / 60) * 30, (m + s / 60) * 6, s * 6];
  return (
    <figure ref={host} id="clock" className="rs-clock" data-open={open}>
      <div className="rs-clock-stage" aria-hidden="true">
        <div className="rs-clock-shadow" />
        <div className="rs-clock-assembly">
          <div className="rs-clock-dial">
            <svg viewBox="0 0 220 220" focusable="false">
              <circle cx="110" cy="110" r="98" fill="none" stroke="#bb995c" strokeWidth=".8" />
              {Array.from({ length: 60 }, (_, i) => (
                <line key={i} x1="110" x2="110" y1="17" y2={i % 5 === 0 ? 28 : 21}
                  stroke={i % 5 === 0 ? "#f5da99" : "#af9571"} strokeWidth={i % 5 === 0 ? 2 : 1}
                  transform={`rotate(${i * 6} 110 110)`} />
              ))}
              {[12, 3, 6, 9].map((n, i) => <text key={n}
                x={[110, 182, 110, 38][i]} y={[43, 114, 184, 114][i]}
                fill="#ebd8b9" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15">{n}</text>)}
            </svg>
          </div>
          {["hour", "minute", "second"].map((hand, i) => (
            <div className={`rs-clock-layer rs-clock-${hand}`} key={hand}>
              <div className="rs-clock-axle" style={{ transform: `rotate(${angles[i]}deg)` }}>
                <i />
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="rs-clock-caption">
        <div><span>India Standard Time</span><time dateTime={reading || undefined}>{reading || "––:––:––"}</time></div>
        <button type="button" aria-pressed={open} onClick={() => setOpen(!open)}>
          <Layers3 size={16} aria-hidden="true" />{open ? "Reassemble" : "Separate layers"}
        </button>
      </figcaption>
    </figure>
  );
}
