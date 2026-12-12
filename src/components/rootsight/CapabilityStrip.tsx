"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function CapabilityStrip({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return <div className="pi-strip" data-paused={paused}>
    <div className="pi-window">
      <div className="pi-track">
        <div>{children}</div>
        <div aria-hidden="true">{children}</div>
      </div>
    </div>
    <button type="button" onClick={() => setPaused(!paused)}
      aria-label={paused ? "Play capabilities" : "Pause capabilities"}>
      {paused ? <Play size={14}/> : <Pause size={14}/>}
    </button>
  </div>;
}
