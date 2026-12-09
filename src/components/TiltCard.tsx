import { useEffect, useRef } from "react";
import { canUsePointerEffects } from "@/lib/motion";

/** Tilts its child in 3D toward the cursor, with a soft glare that follows it. */
export default function TiltCard({
  children,
  max = 8,
  className = "",
}: {
  children: React.ReactNode;
  max?: number;
  className?: string;
}) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const card = cardRef.current;
    if (!zone || !card || !canUsePointerEffects()) return;

    const move = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.transform = `rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
      card.style.setProperty("--glare-x", `${px * 100}%`);
      card.style.setProperty("--glare-y", `${py * 100}%`);
      card.style.setProperty("--glare-o", "1");
    };
    const reset = () => {
      card.style.transform = "";
      card.style.setProperty("--glare-o", "0");
    };

    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", reset);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", reset);
    };
  }, [max]);

  return (
    <div ref={zoneRef} className={`[perspective:1000px] ${className}`}>
      <div
        ref={cardRef}
        className="tilt-card relative rounded-2xl transition-transform duration-300 ease-out will-change-transform"
      >
        {children}
        <div className="tilt-glare pointer-events-none absolute inset-0 rounded-2xl" aria-hidden="true" />
      </div>
    </div>
  );
}
