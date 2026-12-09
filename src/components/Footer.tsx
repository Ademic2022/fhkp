import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
            End of review
          </p>
          <p className="mt-3 font-display text-3xl text-fg sm:text-4xl">
            {profile.name}
          </p>
          <p className="mt-2 font-mono text-xs text-muted">
            {profile.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-muted">
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-accent"
          >
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <span className="text-muted/50">·</span>
          <span className="text-muted/70">
            © {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}