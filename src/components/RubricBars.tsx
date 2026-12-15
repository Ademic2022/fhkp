/* Real results from the CV, drawn as bars filling in. */
const metrics = [
  { label: "ruml acc", value: 0.95, display: "95%" },
  { label: "test cov", value: 0.845, display: "84.5%" },
  { label: "cv acc", value: 0.832, display: "83.2%" },
  { label: "macro-f1", value: 0.8, display: "0.80" },
];

export default function RubricBars() {
  return (
    <ul className="space-y-2.5" aria-label="Measured project results">
      {metrics.map((m, i) => (
        <li key={m.label} className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em]">
          <span className="w-20 shrink-0 text-muted">{m.label}</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line/70" aria-hidden="true">
            <span
              className="score-bar absolute inset-y-0 left-0 rounded-full bg-accent"
              style={{ width: `${m.value * 100}%`, animationDelay: `${400 + i * 180}ms` }}
            />
          </span>
          <span className="w-11 shrink-0 text-right tabular-nums text-fg">{m.display}</span>
        </li>
      ))}
    </ul>
  );
}
