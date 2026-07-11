import { ScrollReveal } from "@/components/scroll-reveal";

export function HeroRibbon({ image }: { image: string }) {
  return (
    <section id="r-hero" className="ribbon relative h-[100svh] min-h-[560px] w-full">
      <div className="tide-frame absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${image}?auto=format&fit=crop&w=2200&q=75`}
          alt="Ribarske brodice u luci u sumrak (ilustrativno)"
          className="h-full w-full object-cover"
        />
      </div>

      <ScrollReveal>
        <div className="ribbon-inset relative z-10 flex h-full flex-col justify-end pb-20 pt-24 sm:pb-28">
          <div data-reveal className="text-label mb-5 text-[0.68rem] text-deep-foreground/80">
            Šibenik · Obala Tuđmana 5 · uz samu rivu
          </div>
          <h1
            data-reveal
            className="font-display max-w-4xl text-[clamp(3.5rem,11vw,9rem)] italic leading-[0.95] text-deep-foreground"
          >
            More
          </h1>
          <p data-reveal className="mt-6 max-w-md text-lg text-deep-foreground/85">
            Restoran na šibenskoj rivi — stol tik uz vodu, svježa riba i
            plodovi mora iz Jadrana.
          </p>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="tel:+385919888602"
              className="text-label bg-accent px-6 py-3 text-[0.7rem] text-deep transition-colors hover:bg-accent-strong"
            >
              Nazovi — 091 988 8602
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Restoran+More+Obala+Tu%C4%91mana+5+%C5%A0ibenik"
              target="_blank"
              rel="noreferrer"
              className="text-label border border-deep-foreground/50 px-6 py-3 text-[0.7rem] text-deep-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Kako do nas
            </a>
            <span className="text-label ml-1 text-[0.68rem] text-deep-foreground/70">
              TripAdvisor 4.2/5 · 600+ recenzija
            </span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
