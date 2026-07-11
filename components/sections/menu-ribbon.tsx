import { ScrollReveal } from "@/components/scroll-reveal";

const CATEGORIES = [
  { num: "01", title: "Riba i školjke", note: "svježe, s dnevne ponude" },
  { num: "02", title: "Plodovi mora", note: "hobotnica, lignje, škampi" },
  { num: "03", title: "Rižoti", note: "crni, morski, sezonski" },
  { num: "04", title: "Tjestenine", note: "uklj. bezglutenske opcije" },
  { num: "05", title: "Pizze", note: "klasične, bezglutenska podloga dostupna" },
  { num: "06", title: "Salate i prilozi", note: "" },
  { num: "07", title: "Vina i pića", note: "domaća i regionalna karta" },
] as const;

export function MenuRibbon() {
  return (
    <section id="r-menu" className="ribbon w-full bg-deep py-24 sm:py-32">
      <ScrollReveal>
        <div className="ribbon-inset">
          <div data-reveal className="mb-14 flex items-baseline justify-between gap-6">
            <span className="text-label text-[0.7rem] text-tide">04 — Jelovnik</span>
            <span className="text-label text-[0.65rem] text-deep-muted-foreground">
              Cijene prilagođene gostima · upit na licu mjesta
            </span>
          </div>

          <ul className="divide-y divide-deep-border/50 border-t border-b border-deep-border/50">
            {CATEGORIES.map((c) => (
              <li
                key={c.num}
                data-reveal
                className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="text-label w-14 shrink-0 text-[0.75rem] text-accent">
                  {c.num}
                </span>
                <span className="font-display flex-1 text-2xl italic text-deep-foreground sm:text-3xl">
                  {c.title}
                </span>
                {c.note && (
                  <span className="text-sm text-deep-muted-foreground">{c.note}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}
