import { ScrollReveal } from "@/components/scroll-reveal";

export function PanoramaRibbon({ image }: { image: string }) {
  return (
    <section id="r-panorama" className="ribbon relative h-[80svh] min-h-[440px] w-full">
      <div className="tide-frame absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${image}?auto=format&fit=crop&w=2200&q=72`}
          alt="Jadranska luka navečer (ilustrativno)"
          className="h-full w-full object-cover"
        />
      </div>

      <ScrollReveal>
        <div className="ribbon-inset relative z-10 flex h-full flex-col items-center justify-center text-center">
          <div data-reveal className="text-label mb-4 text-[0.68rem] text-deep-foreground/75">
            05 — Ocjena gostiju
          </div>
          <div
            data-reveal
            className="font-display text-[clamp(3.5rem,10vw,7.5rem)] italic leading-none text-deep-foreground"
          >
            4.2<span className="text-[0.4em] not-italic text-deep-foreground/70">/5</span>
          </div>
          <p data-reveal className="mt-4 max-w-md text-deep-foreground/85">
            600+ recenzija na TripAdvisoru — gosti izdvajaju svježinu ribe i
            pogled na more uz sam stol.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
