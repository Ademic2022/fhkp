import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/lib/useInView";

/** Counts a stat like "95%" or "4+" up from zero once it scrolls into view. */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const decimals = match?.[2].split(".")[1]?.length ?? 0;
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  const [reduced] = useState(prefersReducedMotion);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reduced || Number.isNaN(target)) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setCurrent(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, target, duration]);

  if (!match || Number.isNaN(target)) return <span>{value}</span>;

  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {(reduced ? target : current).toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {match[3]}
    </span>
  );
}
