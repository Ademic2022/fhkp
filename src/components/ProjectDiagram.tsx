import type { DiagramKind } from "@/lib/data";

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

const specs: Record<DiagramKind, Spec> = {
  health: {
    title: "Healthcare platform architecture diagram",
    clients: [
      { label: "Patients", sub: "intake" },
      { label: "Care team", sub: "staff roles" },
    ],
    hub: { label: "Node API", sub: ["JWT · RBAC", "HIPAA-compliant"] },
    services: [
      { label: "Intake", sub: "patient records" },
      { label: "Referrals", sub: "care coordination" },
      { label: "AI assistant", sub: "RAG · OpenAI · Claude", tone: "status", dashedEdge: true },
      { label: "Role views", sub: "patient · staff" },
    ],
    extra: { label: "CI/CD", sub: "DigitalOcean deploy" },
    store: { label: "PostgreSQL", sub: "primary store" },
  },
  ruml: {
    title: "AI-assisted code-to-RUML reverse engineering diagram",
    clients: [{ label: "Source code", sub: "1,000+ classes" }],
    hub: { label: "LLM pipeline", sub: ["GPT-5", "Claude Opus 4"] },
    services: [
      { label: "Reverse engineer", sub: "code → model" },
      { label: "RUML sheet", sub: "unified spreadsheet", tone: "status", dashedEdge: true },
      { label: "Accuracy check", sub: "95% diagrams correct" },
      { label: "Time trials", sub: "n = 30 · p = 0.0001" },
    ],
    extra: { label: "Paper", sub: "ICSE 2027 submission" },
    store: { label: "Classical UML", sub: "baseline" },
  },
  inventory: {
    title: "Secure inventory management architecture diagram",
    clients: [{ label: "React client", sub: "50K+ req / day" }],
    hub: { label: "Node API", sub: ["JWT · RBAC", "rate limited"] },
    services: [
      { label: "Inventory", sub: "CRUD" },
      { label: "Cache", sub: "Redis", tone: "status", dashedEdge: true },
      { label: "Auth", sub: "JWT · roles" },
      { label: "Containers", sub: "Docker" },
    ],
    extra: { label: "Security CI", sub: "CodeQL · Trivy · audit" },
    store: { label: "MongoDB", sub: "primary store" },
  },
  finance: {
    title: "Personal finance tracker architecture diagram",
    clients: [{ label: "User", sub: "React · Tailwind" }],
    hub: { label: "Node API", sub: ["CRUD endpoints"] },
    services: [
      { label: "Dashboards", sub: "real-time", tone: "status", dashedEdge: true },
      { label: "Transactions", sub: "create · update" },
      { label: "Soft delete", sub: "recoverable" },
      { label: "Supabase", sub: "hosted Postgres" },
    ],
    store: { label: "PostgreSQL", sub: "normalized schema" },
  },
  iot: {
    title: "Smart home IoT simulation design diagram",
    clients: [{ label: "User", sub: "JavaFX UI" }],
    hub: { label: "Home controller", sub: ["Singleton", "Factory-built devices"] },
    services: [
      { label: "Device events", sub: "Observer", tone: "status", dashedEdge: true },
      { label: "Actions", sub: "Command" },
      { label: "Device modes", sub: "State" },
      { label: "Behaviours", sub: "Strategy" },
    ],
    extra: { label: "Tests", sub: "JUnit" },
    store: { label: "SQLite", sub: "persistence" },
  },
  mentor: {
    title: "Mentorship-matching platform architecture diagram",
    clients: [
      { label: "Mentees", sub: "aspiring devs" },
      { label: "Mentors", sub: "professionals" },
    ],
    hub: { label: ".NET API", sub: ["C#"] },
    services: [
      { label: "Profiles", sub: "both sides" },
      { label: "Matching", sub: "mentor ↔ mentee", tone: "status", dashedEdge: true },
      { label: "Connections", sub: "requests" },
      { label: "React UI", sub: "frontend" },
    ],
    store: { label: "SQL Server", sub: "primary store" },
  },
  database: {
    title: "Recruitment pipeline database design diagram",
    clients: [{ label: "Recruiters", sub: "pipeline stages" }],
    hub: { label: "17 tables", sub: ["normalized to BCNF"] },
    services: [
      { label: "Triggers", sub: "integrity rules" },
      { label: "Procedures", sub: "stored logic" },
      { label: "Audit history", sub: "every change", tone: "status", dashedEdge: true },
      { label: "Reporting views", sub: "+ indexes" },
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
}: {
  kind: DiagramKind;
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
    <g>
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
}: {
  kind: DiagramKind;
  d: string;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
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
    <g>
      <rect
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

  return (
    <svg viewBox="0 0 640 300" className="w-full" role="img" aria-label={spec.title}>
      <Defs kind={kind} />

      {single ? (
        <>
          <Edge kind={kind} d="M124,90 H185" />
          <Node kind={kind} x={14} y={62} w={110} h={56} {...spec.clients[0]} />
        </>
      ) : (
        spec.clients.slice(0, 2).map((client, i) => (
          <g key={client.label}>
            <Edge kind={kind} d={`M124,${42 + i * 66} H185`} />
            <Node kind={kind} x={14} y={20 + i * 66} w={110} h={44} {...client} />
          </g>
        ))
      )}

      <Hub label={spec.hub.label} sub={spec.hub.sub} />

      {spec.services.map((service, i) => (
        <g key={service.label}>
          <Edge kind={kind} d={`M325,${SERVICES_Y[i] + 20} H410`} dashed={service.dashedEdge} />
          <Node kind={kind} x={410} y={SERVICES_Y[i]} w={152} h={40} {...service} />
        </g>
      ))}

      {spec.extra && (
        <g>
          <Edge kind={kind} d="M486,202 V224" dashed={spec.extra.dashedEdge} />
          <Node kind={kind} x={410} y={224} w={152} h={40} {...spec.extra} />
        </g>
      )}

      <Edge kind={kind} d="M255,196 V218" />
      <Node kind={kind} x={180} y={218} w={150} h={40} {...spec.store} />
    </svg>
  );
}
