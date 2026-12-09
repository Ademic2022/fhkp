import { Link } from "react-router";
import ProjectDiagram from "@/components/ProjectDiagram";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ongoing, projects } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Work() {
  usePageMeta({
    title: "Work — Fatimah K. Hassan",
    description:
      "Selected projects with architecture diagrams: Bariatric-Path, RUML research, Secure Inventory, Wallet Wizard, Smart Home Simulation, FindAMentor, and a recruitment database.",
    path: "/work",
  });
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-10 lg:pt-36">
      <SectionHeading
        index="01"
        title="Selected projects"
        intro="The diagrams below show how each project fits together: what the problem was, how I broke it down, and what holds it together."
      />

      <div className="mt-16 space-y-24">
        {projects.map((project, i) => (
          <Reveal key={project.slug}>
            <article
              id={project.slug}
              className="scroll-mt-28 border-t border-line pt-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-4xl text-fg sm:text-5xl">
                    {project.name}
                  </h2>
                </div>
                <div className="max-w-sm sm:text-right">
                  <p className="font-mono text-xs leading-relaxed text-status">
                    {project.tagline}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {project.date}
                  </p>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full border border-status/40 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-status transition-colors hover:border-status hover:text-fg"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
                      Live
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-9 overflow-hidden rounded-2xl border border-line bg-base">
                <div className="flex items-center justify-between border-b border-line px-5 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                    architecture · {project.slug}
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-accent/70" />
                    <span className="h-2 w-2 rounded-full bg-status/60" />
                    <span className="h-2 w-2 rounded-full bg-fg/15" />
                  </div>
                </div>
                <div className="p-5 sm:p-8">
                  <ProjectDiagram kind={project.diagram} />
                </div>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                    The problem
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                    My approach
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.approach.map((line) => (
                      <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-fg/90">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-status" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-24 overflow-hidden rounded-2xl border border-line">
          <div className="flex items-center justify-between border-b border-line bg-base/60 px-5 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              alongside the code
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-status">
              ongoing
            </span>
          </div>
          <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <div>
              <h2 className="font-display text-3xl text-fg sm:text-4xl">
                {ongoing.name}
              </h2>
              <p className="mt-2 font-mono text-xs text-status">
                {ongoing.tagline}
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                {ongoing.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {ongoing.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <p className="shrink-0 font-display text-6xl italic text-accent/40">
              +
            </p>
          </div>
        </div>
      </Reveal>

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