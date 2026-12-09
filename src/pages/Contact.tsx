import Clock from "@/components/Clock";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/data";
import { usePageMeta } from "@/lib/usePageMeta";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, external: true },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
];

export default function Contact() {
  usePageMeta({
    title: "Contact — Fatimah K. Hassan",
    description:
      "Open to AI training, evaluation, and software engineering roles. Email fattyhassan14@gmail.com or find me on GitHub and LinkedIn.",
    path: "/contact",
  });
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 text-center lg:px-10 lg:pt-36">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
          Contact · 04
        </p>
      </Reveal>

      <Reveal delay={100}>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-tight text-fg sm:text-5xl lg:text-6xl">
          Let&apos;s make it
          <span className="italic text-accent"> more accurate.</span>
        </h1>
      </Reveal>

      <Reveal delay={200}>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
          {profile.availability}. The fastest way to reach me is email,
          phone number available on request, kept off the page to stay out of
          scraper databases.
        </p>
      </Reveal>

      <Reveal delay={300}>
        <div className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-bg transition-colors hover:bg-fg"
          >
            {profile.email}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </Reveal>

      <Reveal delay={400}>
        <div className="mx-auto mt-16 max-w-md divide-y divide-line rounded-2xl border border-line text-left">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 px-7 py-5 transition-colors hover:bg-base/40"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {link.label}
              </span>
              <span className="flex items-center gap-2 text-sm text-fg transition-colors group-hover:text-accent">
                {link.value}
                {link.external && (
                  <span className="text-muted" aria-hidden="true">
                    ↗
                  </span>
                )}
              </span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={500}>
        <div className="mt-12 flex items-center justify-center font-mono text-xs text-muted">
          <Clock />
        </div>
        <p className="mt-8 text-xs text-muted">
          Prefer async? Email works — I reply within a day or two.
        </p>
      </Reveal>
    </section>
  );
}