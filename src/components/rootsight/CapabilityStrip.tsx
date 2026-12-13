import type { ReactNode } from "react";

export function CapabilityStrip({ children }: { children: ReactNode }) {
  return <div className="pi-strip">
    <div className="pi-window">
      <div className="pi-track">
        <div>{children}</div>
        <div aria-hidden="true">{children}</div>
      </div>
    </div>
  </div>;
}
