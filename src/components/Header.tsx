import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import ScrollProgress from "@/components/ScrollProgress";

const links = [
  { to: "/work", index: "01", label: "Work" },
  { to: "/experience", index: "02", label: "Experience" },
  { to: "/about", index: "03", label: "About" },
  { to: "/contact", index: "04", label: "Contact" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (linkTo: string) =>
    linkTo === "/" ? pathname === "/" : pathname.startsWith(linkTo);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-md">
      <ScrollProgress />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Fatimah K. Hassan — home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-accent transition-colors group-hover:border-accent">
            <svg
              viewBox="0 0 100 100"
              className="h-[22px] w-[22px]"
              fill="none"
              stroke="currentColor"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 76 V24 h26 M16 50 h20" />
              <path d="M58 24 v52 M84 24 v52 M58 50 h26" />
            </svg>
          </span>
          <span className="hidden text-sm font-medium tracking-wide text-fg sm:block">
            Fatimah K. Hassan
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {links.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-baseline gap-1.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "text-fg"
                    : "text-muted hover:text-fg"
                }`}
              >
                <span
                  className={`text-[10px] ${
                    active ? "text-accent" : "text-muted/60"
                  }`}
                >
                  {link.index}
                </span>
                {link.label}
                {active && (
                  <span className="self-center h-1 w-1 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 flex-col items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent md:hidden"
        >
          <span
            aria-hidden="true"
            className={`h-[1.5px] w-4 bg-current transition-transform duration-200 ${
              open ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`h-[1.5px] w-4 bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`h-[1.5px] w-4 bg-current transition-transform duration-200 ${
              open ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`md:hidden ${open ? "block" : "hidden"}`}
      >
        <nav
          aria-label="Primary mobile"
          className="border-t border-line bg-bg/95 px-5 py-4 backdrop-blur-md"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const active = isActive(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-baseline gap-3 rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "bg-line/40 text-fg"
                        : "text-muted hover:bg-line/30 hover:text-fg"
                    }`}
                  >
                    <span
                      className={`text-xs ${
                        active ? "text-accent" : "text-muted/60"
                      }`}
                    >
                      {link.index}
                    </span>
                    {link.label}
                    {active && (
                      <span className="ml-auto self-center h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}