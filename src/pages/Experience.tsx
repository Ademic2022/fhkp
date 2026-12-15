import { Link } from "react-router";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience, stats } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Experience() {
  usePageMeta({
    title: "Experience — Fatimah K. Hassan",
    description:
      "AI training and evaluation, software engineering and mobile AI research at Boston University, freelance full-stack development, teaching, and mentoring.",
    path: "/experience",
  });
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-10 lg:pt-36">
      <SectionHeading
        index="02"
        title="Where I've worked"
        intro="From the classroom to data, software, and AI, one through-line: checking that the output is right, whether it comes from a student, a dataset, a codebase, or a model."
      />

      <ol className="relative mt-16 max-w-3xl">
        {experience.map((job, i) => (
          <li key={job.company} className="relative pb-16 pl-14 last:pb-0">
            {i < experience.length - 1 && (
              <span
                className="absolute left-[7px] top-12 bottom-0 w-px bg-line"
                aria-hidden="true"
              />
            )}
            <span
              className="absolute left-0 top-2 font-mono text-xs leading-none text-accent"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className="absolute left-[3px] top-1 h-[9px] w-[9px] rounded-full border border-accent bg-bg"
              aria-hidden="true"
            />

            <Reveal delay={i * 80}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="font-display text-3xl leading-tight text-fg">
                  {job.role}
                </h2>
                {job.period && (
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                )}
              </div>
              <p className="mt-1.5 font-mono text-sm text-status">{job.company}</p>

              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                {job.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[15px] leading-relaxed text-fg/90"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-status" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-line pt-12 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-5xl font-medium text-fg">
                {stat.value}
                <span className="text-accent">.</span>
              </div>
              <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link
            to="/about"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            ← More about me
          </Link>
          <Link
            to="/work"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            View the work →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}