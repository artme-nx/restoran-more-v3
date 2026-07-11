import { ScrollReveal } from "@/components/scroll-reveal";

export function TrustRibbon() {
  return (
    <section id="r-trust" className="ribbon w-full bg-card py-24 sm:py-32">
      <ScrollReveal>
        <div className="ribbon-inset grid gap-10 md:grid-cols-12 md:gap-6">
          <div data-reveal className="md:col-span-4">
            <span className="text-label text-[0.7rem] text-accent-strong">
              06 — Zašto More
            </span>
          </div>
          <div data-reveal className="md:col-span-8 space-y-6">
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] italic leading-snug text-foreground">
              Mjesto na rivi otvoreno za svakog gosta — bez obzira dolazite
              li s broda, iz starog grada ili ste u prolazu.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              Cijene su prilagođene i domaćim i inozemnim gostima, a u
              ponudi su i bezglutenske varijante pizze i tjestenine za goste
              s posebnim potrebama u prehrani. Lokacija na samoj rivi znači
              da je restoran lako dostupan pješice iz cijelog centra
              Šibenika.
            </p>
            <div className="flex flex-wrap gap-x-10 gap-y-3 pt-2 text-sm text-muted-foreground">
              <span>TripAdvisor 4.2/5 · 600+ recenzija</span>
              <span>Bezglutenske opcije dostupne</span>
              <span>Uz samu rivu, pješice iz centra</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
