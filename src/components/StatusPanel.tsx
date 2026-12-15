import Clock from "@/components/Clock";
import RubricBars from "@/components/RubricBars";
import { profile } from "@/lib/data";

const rows: [string, string, "accent" | "status" | "muted"][] = [
  ["name", profile.name, "muted"],
  ["role", "SWE · AI & ML", "muted"],
  ["focus", "Applied AI · evals", "muted"],
  ["degree", "M.S. · Boston U", "muted"],
  ["base", profile.location, "muted"],
  ["status", "open to work", "status"],
];

export default function StatusPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card/90 shadow-[0_30px_70px_-35px_rgba(24,32,47,0.35)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-status/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          evaluator.json
        </span>
      </div>

      <div className="px-5 pb-5 pt-6">
        <pre className="m-0 font-mono text-[12.5px] leading-[2]">
          <span className="text-muted">{"{"}</span>
          {rows.map(([key, value, tone]) => (
            <div key={key} className="flex">
              <span className="w-[4.5rem] shrink-0 text-muted">{key}:</span>
              <span
                className={
                  tone === "status"
                    ? "text-status"
                    : tone === "accent"
                      ? "text-accent"
                      : "text-fg"
                }
              >
                {value}
              </span>
            </div>
          ))}
          <div className="flex">
            <span className="w-[4.5rem] shrink-0 text-muted">clock:</span>
            <span className="text-fg">
              <Clock />
            </span>
          </div>
          <span className="text-muted">{"}"}</span>
          <span className="blink text-accent">▍</span>
        </pre>
      </div>

      <div className="border-t border-line px-5 pb-4 pt-5">
        <RubricBars />
        <p className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>project results</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-status" />
            measured
          </span>
        </p>
      </div>
    </div>
  );
}
