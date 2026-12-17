import type { CSSProperties } from "react";
import type { DiagramKind } from "@/lib/data";
import { useInView } from "@/lib/useInView";

type Tone = "line" | "signal" | "status";

type Box = {
  label: string;
  sub?: string;
  tone?: Tone;
  dashedEdge?: boolean;
};

type Spec = {
  title: string;
  clients: Box[];
  hub: { label: string; sub: string[] };
  services: Box[];
  extra?: Box;
  store: Box;
};

/* 640 x 300 canvas. Same column layout for every system:
   clients (left) -> tall hub (centre) -> component column (right) -> data store + extras (bottom).
 */
const SERVICES_Y = [10, 58, 106, 154];

/** Stagger offset, read by the .dg-* transitions in index.css. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const specs: Record<DiagramKind, Spec> = {
  health: {
    title: "Healthcare platform architecture diagram",
    clients: [
      { label: "Patients", sub: "intake" },
      { label: "Care team", sub: "staff roles" },
    ],
    hub: { label: "Express API", sub: ["Firebase Auth", "RBAC · audit log"] },
    services: [
      { label: "Intake", sub: "patient records" },
      { label: "Routing", sub: "specialists · care" },
      { label: "AI assistant", sub: "FastAPI · RAG · private", tone: "status", dashedEdge: true },
      { label: "Security tests", sub: "STRIDE · 16 cases" },
    ],
    extra: { label: "CI pipeline", sub: "351 tests · CodeQL · ZAP" },
    store: { label: "PostgreSQL", sub: "via Prisma" },
  },
  waste: {
    title: "Waste sorting computer-vision pipeline diagram",
    clients: [{ label: "Photo", sub: "Gradio upload" }],
    hub: { label: "MobileNetV2", sub: ["frozen features", "class-weighted head"] },
    services: [
      { label: "Dedupe", sub: "SHA-256 · pHash" },
      { label: "Grouped split", sub: "70 / 15 / 15" },
      { label: "Top-3 classes", sub: "6 materials", tone: "status", dashedEdge: true },
      { label: "Low confidence", sub: "< 0.70 → warn" },
    ],
    extra: { label: "Results", sub: "83.2% acc · 0.80 F1" },
    store: { label: "TrashNet", sub: "2,527 images" },
  },
  agent: {
    title: "Agentic planning loop diagram",
    clients: [{ label: "User", sub: "Streamlit UI" }],
    hub: { label: "Agent loop", sub: ["guardrails", "Claude API"] },
    services: [
      { label: "Plan", sub: "break down goal" },
      { label: "Act", sub: "run the step" },
      { label: "Check", sub: "verify output", tone: "status", dashedEdge: true },
      { label: "Reflect", sub: "adjust plan" },
    ],
    extra: { label: "Eval harness", sub: "measures behavior" },
    store: { label: "pytest", sub: "28 tests · test-first" },
  },
  ruml: {
    title: "AI-assisted code-to-RUML reverse engineering diagram",
    clients: [{ label: "Source code", sub: "1,000+ classes" }],
    hub: { label: "LLM pipeline", sub: ["GPT-5", "Claude Opus 4"] },
    services: [
      { label: "Reverse engineer", sub: "code → model" },
      { label: "RUML view", sub: "single unified view", tone: "status", dashedEdge: true },
      { label: "Output review", sub: "95% accurate" },
      { label: "Time trials", sub: "n = 30 · p = 0.0001" },
    ],
    extra: { label: "Paper", sub: "in revision · 2027" },
    store: { label: "Classical UML", sub: "baseline" },
  },
  cnn: {
    title: "CNN optimization and transfer learning experiment diagram",
    clients: [{ label: "CIFAR-10", sub: "images" }],
    hub: { label: "Experiments", sub: ["33 runs", "3 seeds each"] },
    services: [
      { label: "Learning rate", sub: "one factor at a time" },
      { label: "Filters · kernel", sub: "architecture" },
      { label: "Dropout", sub: "regularization" },
      { label: "Transfer learning", sub: "51% → 83%", tone: "status", dashedEdge: true },
    ],
    extra: { label: "Evaluation", sub: "separate val · test" },
    store: { label: "Run logs", sub: "resumable · Drive" },
  },
  inventory: {
    title: "Secure inventory tracker architecture diagram",
    clients: [{ label: "React client", sub: "3 roles" }],
    hub: { label: "Express API", sub: ["JWT refresh tokens", "rate limited"] },
    services: [
      { label: "Inventory", sub: "CRUD" },
      { label: "Auth", sub: "bcrypt · lockout" },
      { label: "Cache", sub: "Redis", tone: "status", dashedEdge: true },
      { label: "Deploy", sub: "Docker · Nginx" },
    ],
    extra: { label: "Security CI", sub: "CodeQL · ZAP · Trivy" },
    store: { label: "MongoDB Atlas", sub: "primary store" },
  },
  ops: {
    title: "Internal operations platform architecture diagram",
    clients: [{ label: "Staff", sub: "Material UI" }],
    hub: { label: "Next.js", sub: ["TanStack Query"] },
    services: [
      { label: "Staff records", sub: "people" },
      { label: "Stock inventory", sub: "materials", tone: "status", dashedEdge: true },
      { label: "Generators", sub: "asset tracking" },
      { label: "Node.js API", sub: "backend" },
    ],
    store: { label: "MongoDB", sub: "primary store" },
  },
  finance: {
    title: "Personal finance tracker architecture diagram",
    clients: [{ label: "User", sub: "Next.js 14" }],
    hub: { label: "Express API", sub: ["TypeScript", "CRUD endpoints"] },
    services: [
      { label: "Dashboards", sub: "budget analytics", tone: "status", dashedEdge: true },
      { label: "Idempotency", sub: "no duplicates" },
      { label: "Soft delete", sub: "recoverable" },
      { label: "Money type", sub: "NUMERIC(12,2)" },
    ],
    store: { label: "PostgreSQL", sub: "UUID keys" },
  },
  iot: {
    title: "Smart home IoT simulation design diagram",
    clients: [{ label: "User", sub: "JavaFX UI" }],
    hub: { label: "Home facade", sub: ["Singleton", "thread pools"] },
    services: [
      { label: "Device events", sub: "Observer", tone: "status", dashedEdge: true },
      { label: "Actions", sub: "Command" },
      { label: "New devices", sub: "Factory" },
      { label: "Operations", sub: "Visitor" },
    ],
    extra: { label: "Lookups", sub: "< 50 ms · 1,000+" },
    store: { label: "SQLite", sub: "via JDBC" },
  },
  database: {
    title: "Recruitment pipeline database design diagram",
    clients: [{ label: "Recruiting", sub: "fellowship hiring" }],
    hub: { label: "16 tables", sub: ["BCNF", "user supertype"] },
    services: [
      { label: "Procedures", sub: "PL/pgSQL · ACID" },
      { label: "Indexes", sub: "22 FK · query" },
      { label: "KPI view", sub: "dashboard", tone: "status", dashedEdge: true },
      { label: "Subtypes", sub: "3 user roles" },
    ],
    store: { label: "PostgreSQL", sub: "engine" },
  },
};

function Node({
  kind,
  x,
  y,
  w,
  h,
  label,
  sub,
  tone = "line",
  wait = 0,
}: {
  kind: DiagramKind;
  wait?: number;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: Tone;
}) {
  const stroke =
    tone === "signal"
      ? "var(--color-accent)"
      : tone === "status"
        ? "var(--color-status)"
        : "var(--color-edge)";

  const filter =
    tone === "signal"
      ? "drop-shadow(0 0 10px rgba(185,71,31,0.18))"
      : tone === "status"
        ? "drop-shadow(0 0 10px rgba(15,110,102,0.16))"
        : "drop-shadow(0 2px 5px rgba(24,32,47,0.08))";

  return (
    <g className="dg-node" style={delay(wait)}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={5}
        fill={`url(#grad-${kind})`}
        stroke={stroke}
        strokeWidth={tone === "line" ? 1 : 1.5}
        style={{ filter }}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + (sub ? -3 : 4)}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={tone === "signal" ? "var(--color-accent)" : "var(--color-fg)"}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="9"
          fill="var(--color-muted)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Edge({
  kind,
  d,
  dashed = false,
  wait = 0,
}: {
  kind: DiagramKind;
  d: string;
  dashed?: boolean;
  wait?: number;
}) {
  // Solid edges draw themselves in; dashed "live" edges keep flowing.
  return (
    <path
      d={d}
      className={dashed ? "dg-edge dg-flow" : "dg-edge dg-draw"}
      style={delay(wait)}
      pathLength={dashed ? undefined : 1}
      stroke={dashed ? "var(--color-status)" : "var(--color-edge)"}
      strokeWidth={1.25}
      strokeDasharray={dashed ? "3 5" : undefined}
      strokeLinecap="round"
      fill="none"
      markerEnd={`url(#arrow-${dashed ? "status" : "line"}-${kind})`}
    />
  );
}

function Defs({ kind }: { kind: DiagramKind }) {
  return (
    <defs>
      <linearGradient id={`grad-${kind}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--color-card)" />
        <stop offset="1" stopColor="var(--color-base)" />
      </linearGradient>
      {(["line", "status"] as const).map((tone) => (
        <marker
          key={tone}
          id={`arrow-${tone}-${kind}`}
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path
            d="M0,0 L8,4 L0,8 z"
            fill={tone === "status" ? "var(--color-status)" : "var(--color-edge)"}
          />
        </marker>
      ))}
    </defs>
  );
}

/* Tall centre block everything hangs off. */
function Hub({ label, sub }: { label: string; sub: string[] }) {
  return (
    <g className="dg-node" style={delay(150)}>
      <rect
        className="dg-hub"
        x={185}
        y={10}
        width={140}
        height={186}
        rx={10}
        fill="var(--color-card)"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        style={{ filter: "drop-shadow(0 0 14px rgba(185,71,31,0.14))" }}
      />
      <text
        x={255}
        y={103 - (sub.length - 1) * 6}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="12"
        fontWeight="500"
        fill="var(--color-accent)"
      >
        {label}
      </text>
      {sub.map((line, i) => (
        <text
          key={line}
          x={255}
          y={103 + 14 + i * 12}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="9"
          fill="var(--color-muted)"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export default function ProjectDiagram({ kind }: { kind: DiagramKind }) {
  const spec = specs[kind];
  const single = spec.clients.length === 1;
  const [ref, live] = useInView<SVGSVGElement>(0.3);

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 300"
      className={`diagram w-full ${live ? "is-live" : ""}`}
      role="img"
      aria-label={spec.title}
    >
      <Defs kind={kind} />

      {single ? (
        <>
          <Edge kind={kind} d="M124,90 H185" wait={100} />
          <Node kind={kind} x={14} y={62} w={110} h={56} {...spec.clients[0]} />
        </>
      ) : (
        spec.clients.slice(0, 2).map((client, i) => (
          <g key={client.label}>
            <Edge kind={kind} d={`M124,${42 + i * 66} H185`} wait={100 + i * 80} />
            <Node kind={kind} x={14} y={20 + i * 66} w={110} h={44} wait={i * 80} {...client} />
          </g>
        ))
      )}

      <Hub label={spec.hub.label} sub={spec.hub.sub} />

      {spec.services.map((service, i) => (
        <g key={service.label}>
          <Edge
            kind={kind}
            d={`M325,${SERVICES_Y[i] + 20} H410`}
            dashed={service.dashedEdge}
            wait={400 + i * 120}
          />
          <Node kind={kind} x={410} y={SERVICES_Y[i]} w={152} h={40} wait={500 + i * 120} {...service} />
        </g>
      ))}

      {spec.extra && (
        <g>
          <Edge kind={kind} d="M486,202 V224" dashed={spec.extra.dashedEdge} wait={1000} />
          <Node kind={kind} x={410} y={224} w={152} h={40} wait={1100} {...spec.extra} />
        </g>
      )}

      <Edge kind={kind} d="M255,196 V218" wait={350} />
      <Node kind={kind} x={180} y={218} w={150} h={40} wait={450} {...spec.store} />
    </svg>
  );
}
