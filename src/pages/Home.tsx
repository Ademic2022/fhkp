import { Link } from "react-router";
import BackToTop from "@/components/BackToTop";
import CursorSpotlight from "@/components/CursorSpotlight";
import Magnetic from "@/components/Magnetic";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StatusPanel from "@/components/StatusPanel";
import TiltCard from "@/components/TiltCard";
import { experience, focus, profile, projects, stats } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M2 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  usePageMeta({
    title: "Fatimah K. Hassan — Software Engineer & AI Evaluator",
    description:
      "Full-stack software engineer and AI trainer, data annotator, and AI evaluator. M.S. Software Development candidate at Boston University.",
    path: "/",
  });
  return (
    <>
      <CursorSpotlight />
      <BackToTop />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 lg:px-10 lg:pb-24 lg:pt-40">
          <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Reveal>
                <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-status" />
                  {profile.role}
                </p>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="mt-7 font-display text-[clamp(2.7rem,7vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.01em] text-fg">
                  I build software,
                  <br />
                  then <span className="italic text-accent">check the AI&apos;s work.</span>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted">
                  Full-stack engineer and AI evaluator. I rate LLM responses
                  for accuracy and instruction-following, annotate text, image,
                  and audio data, and ship React, TypeScript, and Node.js
                  applications. M.S. Software Development candidate at Boston
                  University.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Magnetic>
                    <Link
                      to="/work"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-fg"
                    >
                      Selected projects
                      <ArrowIcon />
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <Link
                      to="/contact"
                      className="inline-flex items-center rounded-full border border-line px-7 py-3.5 text-sm font-medium text-fg transition-colors hover:border-muted/50 hover:bg-fg/5"
                    >
                      Get in touch
                    </Link>
                  </Magnetic>
                </div>
              </Reveal>
            </div>

            <Reveal delay={250} className="shrink-0 lg:w-[360px]">
              <TiltCard>
                <StatusPanel />
              </TiltCard>
            </Reveal>
          </div>

          <Reveal delay={350}>
            <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 font-mono text-xs text-muted">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                </span>
                {profile.availability}
              </span>
              <span className="hidden text-muted/40 sm:inline">·</span>
              <span>{profile.location}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* ── SELECTED WORK ────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="01"
            title="Selected projects"
            intro="Healthcare AI, research, secure APIs, and data design, each with the architecture behind it."
          />
          <Reveal delay={120}>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
            >
              All projects
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <Link
                to={`/work#${project.slug}`}
                className="group block border-t border-line py-9 transition-colors hover:bg-base/40 lg:py-11"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-3xl text-fg transition-colors group-hover:text-accent sm:text-4xl">
                      {project.name}
                    </h3>
                    {project.url && (
                      // The card is already a link to the case study, so this opens the live site by script.
                      <span
                        role="link"
                        tabIndex={0}
                        aria-label={`Open ${project.name} live`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.url, "_blank", "noopener,noreferrer");
                        }}
                        onKeyDown={(e) => {
                          if (e.key !== "Enter") return;
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.url, "_blank", "noopener,noreferrer");
                        }}
                        className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 self-center rounded-full border border-status/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-status transition-colors hover:border-status hover:text-fg"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
                        Live
                        <span aria-hidden="true">↗</span>
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-fg">
                    Case study
                    <ArrowIcon />
                  </span>
                </div>
                <p className="mt-4 max-w-2xl pl-11 text-[15px] leading-relaxed text-muted">
                  {project.tagline}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 pl-11">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-3.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-full border border-line px-3.5 py-1 font-mono text-[11px] text-accent">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
          <div className="h-px bg-line" aria-hidden="true" />
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="border-y border-line bg-base/40">
        <Reveal>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-3 sm:gap-8 lg:px-10 lg:py-20">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-6xl font-medium tracking-tight text-fg">
                  {stat.value}
                  <span className="text-accent">.</span>
                </div>
                <p className="mt-3 max-w-[240px] text-sm leading-relaxed text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── FOCUS ────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-10 lg:py-28">
        <SectionHeading
          index="02"
          title="What I bring"
          intro="Two sides of the same craft: building software carefully, and holding AI output to the same standard."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {focus.map((item, i) => (
            <Reveal key={item.title} delay={i * 60} className="h-full">
              <div className="group flex h-full flex-col bg-bg p-8 transition-colors hover:bg-card lg:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-muted/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {item.blurb}
                </p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={focus.length * 60} className="h-full">
            <div className="flex h-full flex-col justify-between gap-8 bg-bg p-8 lg:p-10">
              <div>
                <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
                  Also fluent in
                </h3>
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-muted">
                  {[
                    "Java",
                    "C# / .NET",
                    "Python",
                    "Django",
                    "Azure",
                    "Docker",
                    "scikit-learn",
                  ].map((tech) => (
                    <li key={tech} className="flex items-center gap-3">
                      <span className="text-accent">·</span>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                Start a conversation
                <ArrowIcon />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CAREER ───────────────────────────────────────── */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading index="03" title="Recent roles" intro="AI evaluation, freelance engineering, and research at Boston University." />
            <Reveal delay={120}>
              <Link
                to="/experience"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
              >
                Full timeline
                <ArrowIcon />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 divide-y divide-line">
            {experience.slice(0, 3).map((job, i) => (
              <Reveal key={job.company} delay={i * 80}>
                <div className="flex flex-col gap-2 py-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-fg">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-status">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <span className="pl-10 font-mono text-xs text-muted sm:pl-0">
                    {job.period}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center lg:px-10 lg:py-36">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
              Next step
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              Need a careful eye
              <span className="italic text-accent"> on your AI?</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              If you&apos;re hiring for AI training, evaluation, or annotation
              work, or for a full-stack engineer who cares about getting the
              details right, I&apos;d like to hear from you.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-bg transition-colors hover:bg-fg"
                >
                  {profile.email}
                  <ArrowIcon />
                </a>
              </Magnetic>
            </div>
            <div className="mt-8 flex items-center justify-center gap-8 font-mono text-xs text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}