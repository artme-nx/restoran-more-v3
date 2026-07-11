import { ScrollReveal } from "@/components/scroll-reveal";

export function IntroRibbon() {
  return (
    <section id="r-intro" className="ribbon w-full bg-background py-24 sm:py-32">
      <ScrollReveal>
        <div className="ribbon-inset grid gap-10 md:grid-cols-12 md:gap-6">
          <div data-reveal className="md:col-span-4">
            <span className="text-label text-[0.7rem] text-accent-strong">
              02 — Na riječnoj rivi
            </span>
          </div>
          <div data-reveal className="md:col-span-8">
            <p className="font-display text-[clamp(1.75rem,3.6vw,3rem)] italic leading-[1.15] text-foreground">
              Ime kaže sve: restoran se nalazi doslovno na moru — na Obali
              Tuđmana, uz šetnicu koja prati šibensku rivu.
            </p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              Stolovi gledaju na vodu i brodice usidrene uz obalu, u kratkoj
              šetnji od starog grada i tvrđave sv. Mihovila. Kuhinja je
              okrenuta moru — svježa riba, školjke i plodovi mora, uz
              rižote i tjestenine s dalmatinskim začinima.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
