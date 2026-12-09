import { useEffect, useState } from "react";
import Magnetic from "@/components/Magnetic";

/** Floating button that appears once the visitor has scrolled past the hero. */
export default function BackToTop({ threshold = 800 }: { threshold?: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      className={`fixed bottom-6 right-5 z-40 transition-all duration-300 lg:bottom-8 lg:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Magnetic>
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          tabIndex={visible ? 0 : -1}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-base/85 text-fg shadow-[0_12px_30px_-14px_rgba(24,32,47,0.35)] backdrop-blur transition-colors hover:border-accent hover:text-accent"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 13.5V3M3.5 7 8 2.5 12.5 7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </Magnetic>
    </div>
  );
}
