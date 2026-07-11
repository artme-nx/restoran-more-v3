"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RIBBONS } from "@/lib/utils";

/**
 * Thin fixed top bar for the ribbon layout, styled as a tide line rather
 * than a boxed nav bar.
 *
 * IMPORTANT: the mobile drawer below is rendered as a SIBLING of the
 * <header>, not nested inside it — a backdrop-blur/transform on an
 * ancestor traps a fixed-position child inside its own stacking/containing
 * block context, which breaks full-viewport overlays on mobile. Keeping
 * them siblings avoids that trap (see site-header-mobile-nav-bug memory).
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-deep-border/60 bg-deep/55 px-[clamp(1.25rem,6vw,5rem)] backdrop-blur-md">
        <a href="#r-hero" className="font-display text-xl italic text-deep-foreground">
          More
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Glavna navigacija">
          {RIBBONS.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className="text-label text-[0.68rem] text-deep-muted-foreground transition-colors hover:text-accent"
            >
              {r.title}
            </a>
          ))}
          <a
            href="tel:+385919888602"
            className="text-label border border-deep-border px-4 py-2 text-[0.65rem] text-deep-foreground transition-colors hover:border-accent hover:text-accent"
          >
            091 988 8602
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          className="text-label flex items-center gap-2 border border-deep-border px-3 py-1.5 text-[0.62rem] text-deep-foreground md:hidden"
        >
          <span aria-hidden>≡</span>
          IZBORNIK
        </button>
      </header>

      {/* Mobile drawer — sibling of the header above, not a child */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Izbornik"
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-deep transition-transform duration-300 ease-out md:hidden",
          open ? "translate-x-0" : "translate-x-full pointer-events-none",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-deep-border/60 px-6">
          <span className="font-display text-xl italic text-deep-foreground">More</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-label border border-deep-border px-3 py-1.5 text-[0.62rem] text-deep-foreground"
          >
            ZATVORI ✕
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1" aria-label="Mobilna navigacija">
          {RIBBONS.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-4 border-b border-deep-border/40 px-6 py-5"
            >
              <span className="text-label text-sm text-accent">{r.num}</span>
              <span className="font-display text-2xl italic text-deep-foreground">
                {r.title}
              </span>
            </a>
          ))}
        </nav>
        <div className="border-t border-deep-border/60 px-6 py-5 text-sm text-deep-muted-foreground">
          Obala Tuđmana 5, Šibenik
          <br />
          <a href="tel:+385919888602" className="text-deep-foreground">
            091 988 8602
          </a>
        </div>
      </div>
    </>
  );
}
