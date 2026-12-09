/* The criteria every AI response gets checked against, drawn as score bars filling in. */
const criteria = [
  { label: "relevance", score: 0.92 },
  { label: "accuracy", score: 0.86 },
  { label: "clarity", score: 0.95 },
  { label: "instructions", score: 0.89 },
];

export default function RubricBars() {
  return (
    <div role="img" aria-label="Illustrative response-evaluation rubric">
      <ul className="space-y-2.5">
        {criteria.map((c, i) => (
          <li key={c.label} className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em]">
            <span className="w-24 shrink-0 text-muted">{c.label}</span>
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line/70">
              <span
                className="score-bar absolute inset-y-0 left-0 rounded-full bg-accent"
                style={{ width: `${c.score * 100}%`, animationDelay: `${400 + i * 180}ms` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
