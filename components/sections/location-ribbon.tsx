import { ScrollReveal } from "@/components/scroll-reveal";

export function LocationRibbon({ image }: { image: string }) {
  return (
    <section id="r-location" className="ribbon relative h-[75svh] min-h-[420px] w-full">
      <div className="tide-frame absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${image}?auto=format&fit=crop&w=2200&q=72`}
          alt="Riva s ribarskim brodicama uz Jadran (ilustrativno)"
          className="h-full w-full object-cover"
        />
      </div>

      <ScrollReveal>
        <div className="ribbon-inset relative z-10 flex h-full flex-col justify-end pb-16 pt-24">
          <span data-reveal className="text-label mb-4 text-[0.68rem] text-deep-foreground/75">
            07 — Lokacija
          </span>
          <h2
            data-reveal
            className="font-display max-w-lg text-[clamp(2rem,5vw,3.75rem)] italic leading-tight text-deep-foreground"
          >
            Obala Tuđmana 5, Šibenik
          </h2>
          <div data-reveal className="mt-8">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Restoran+More+Obala+Tu%C4%91mana+5+%C5%A0ibenik"
              target="_blank"
              rel="noreferrer"
              className="text-label inline-block border border-deep-foreground/50 px-6 py-3 text-[0.7rem] text-deep-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Otvori u Google Maps
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
