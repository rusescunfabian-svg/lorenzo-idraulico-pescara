"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const nav = [
  { href: "#servizi", label: "Servizi" },
  { href: "#perche-noi", label: "Perché noi" },
  { href: "#come-lavoriamo", label: "Come lavoriamo" },
  { href: "#contatti", label: "Contatti" },
];

const PHONE_TEL = "tel:+393291341844";
const PHONE_LABEL = "329 134 1844";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-background/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex flex-col leading-tight transition-opacity hover:opacity-90"
        >
          <span className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
            Lorenzo Di Giovannantonio
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Idraulico · Elettricista
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principale">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={PHONE_TEL}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-accent/40 hover:bg-surface"
        >
          <span
            className="hidden h-2 w-2 animate-pulse rounded-full bg-emerald-400 sm:inline"
            aria-hidden
          />
          {PHONE_LABEL}
        </a>
      </div>
    </header>
  );
}
