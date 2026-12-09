import { useEffect, useRef } from "react";
import { canUsePointerEffects } from "@/lib/motion";

/** Pulls its child toward the cursor while hovered, then springs back. */
export default function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const zoneRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const inner = innerRef.current;
    if (!zone || !inner || !canUsePointerEffects()) return;

    // The hover zone stays put; only the inner span moves, so the measured centre never drifts.
    const move = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      inner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const reset = () => {
      inner.style.transform = "";
    };

    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", reset);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", reset);
    };
  }, [strength]);

  return (
    <span ref={zoneRef} className={`inline-block ${className}`}>
      <span
        ref={innerRef}
        className="inline-block transition-transform duration-300 ease-out will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}
