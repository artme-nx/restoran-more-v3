import { ScrollReveal } from "@/components/scroll-reveal";

export function ContactRibbon() {
  return (
    <section id="r-contact" className="ribbon w-full bg-deep py-20 sm:py-28">
      <ScrollReveal>
        <div className="ribbon-inset">
          <div data-reveal className="grid gap-12 md:grid-cols-3">
            <div>
              <span className="text-label text-[0.7rem] text-tide">08 — Kontakt</span>
              <p className="font-display mt-4 text-3xl italic text-deep-foreground">
                Restoran More
              </p>
            </div>

            <div className="space-y-2 text-deep-foreground/90">
              <p className="text-label text-[0.65rem] text-deep-muted-foreground">Adresa</p>
              <p>Obala Tuđmana 5, 22000 Šibenik</p>
            </div>

            <div className="space-y-2 text-deep-foreground/90">
              <p className="text-label text-[0.65rem] text-deep-muted-foreground">Telefon</p>
              <p>
                <a href="tel:+385919888602" className="hover:text-accent">
                  091 988 8602
                </a>
              </p>
              <p>
                <a href="tel:+38522214986" className="hover:text-accent">
                  022 214 986
                </a>
              </p>
            </div>
          </div>

          <p className="mt-14 max-w-md text-sm text-deep-muted-foreground">
            Radno vrijeme ovisi o sezoni — za rezervaciju stola i trenutne
            informacije najbolje je nazvati unaprijed.
          </p>

          <div className="mt-16 flex flex-col gap-2 border-t border-deep-border/50 pt-6 text-xs text-deep-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Restoran More, Šibenik</span>
            <span>TripAdvisor 4.2/5 · 600+ recenzija</span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
