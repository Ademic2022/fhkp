import { Link } from "react-router";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { bio, certifications, education, skillGroups } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

export default function About() {
  usePageMeta({
    title: "About — Fatimah K. Hassan",
    description:
      "Software engineer specializing in applied AI and machine learning: background, skills, education, and certifications.",
    path: "/about",
  });
  const [first, ...rest] = bio.split("\n\n");

  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-10 lg:pt-36">
      <SectionHeading
        index="03"
        title="About"
        intro="What I do, how I work, and how I got here."
      />

      <Reveal>
        <div className="mt-14 max-w-3xl space-y-7">
          <p className="font-display text-2xl font-medium leading-snug text-fg first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.75] first-letter:text-accent">
            {first}
          </p>
          {rest.map((para) => (
            <p
              key={para}
              className="text-base leading-relaxed text-muted"
            >
              {para}
            </p>
          ))}
        </div>
      </Reveal>

      <div className="mt-24">
        <Reveal>
          <h2 className="font-display text-3xl text-fg sm:text-4xl">
            Skills
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 50} className="h-full">
              <div className="group flex h-full flex-col bg-bg p-8 transition-colors hover:bg-card">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {group.title}
                  </h3>
                  <span className="font-mono text-lg leading-none text-edge/60 transition-colors group-hover:text-accent/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-status/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-status">
                  <span className="h-1 w-1 rounded-full bg-status" />
                  {group.area}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {group.blurb}
                </p>
                <ul className="mt-5 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm text-muted transition-colors group-hover:text-fg/80"
                    >
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-status/70" />
                      {item}
                    </li>
                  ))}
                </ul>
                {group.applied && group.applied.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-7">
                    <span className="mr-1 pt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
                      Applied in
                    </span>
                    {group.applied.map((project) => (
                      <span
                        key={project}
                        className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-[10px] text-fg/70"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-2xl border border-line p-8 lg:p-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Education
            </h2>
            <ul className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.school} className="border-t border-line pt-5">
                  <p className="text-lg font-medium text-fg">{e.school}</p>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {e.credential} · {e.year}
                  </p>
                  {e.note && (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {e.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-2xl border border-line p-8 lg:p-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Certifications
            </h2>
            <ul className="mt-6 space-y-6">
              {certifications.map((c) => (
                <li key={c.name} className="border-t border-line pt-5">
                  <p className="text-lg font-medium text-fg">{c.name}</p>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {c.issuer}
                    {c.year && ` · ${c.year}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link
            to="/experience"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            ← Where I&apos;ve worked
          </Link>
          <Link
            to="/contact"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            Get in touch →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}