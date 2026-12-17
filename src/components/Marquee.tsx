import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-zone overflow-hidden border-y border-line py-4"
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center font-mono text-xs uppercase tracking-[0.3em] text-muted"
              >
                <span className="mx-7 text-accent">✦</span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}