import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Experience from "@/pages/Experience";
import Home from "@/pages/Home";
import Work from "@/pages/Work";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-10 lg:pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
        404
      </p>
      <h1 className="mt-6 font-display text-4xl font-medium leading-tight text-fg sm:text-5xl">
        This page didn&apos;t pass review.
      </h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
        Head back to the start to see the projects, the timeline, and the
        skills.
      </p>
    </section>
  );
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="grain min-h-screen bg-bg text-fg antialiased">
      <a
        href="#main"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full border border-line bg-bg px-4 py-2 font-mono text-xs text-fg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <ScrollManager />
      <main id="main" className="relative">
        <div key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}