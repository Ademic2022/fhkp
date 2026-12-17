import { useInView } from "@/lib/useInView";

/** Connector between timeline entries that grows downward as it scrolls into view. */
export default function TimelineLine() {
  const [ref, inView] = useInView<HTMLSpanElement>(0.2);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`absolute left-[7px] top-12 bottom-0 w-px origin-top bg-line transition-transform duration-[1200ms] ease-out ${
        inView ? "scale-y-100" : "scale-y-0"
      }`}
    />
  );
}
