import { ScrollReveal } from "@/components/scroll-reveal";

const PLATES = [
  { key: "octopus", label: "Hobotnica" },
  { key: "fish", label: "Riba s gradela" },
  { key: "shrimp", label: "Ulov dana" },
] as const;

export function GalleryRibbon({
  images,
}: {
  images: Record<(typeof PLATES)[number]["key"], string>;
}) {
  return (
    <section id="r-gallery" className="ribbon w-full">
      <ScrollReveal>
        <div className="grid w-full grid-cols-1 sm:grid-cols-3">
          {PLATES.map((plate) => (
            <div
              key={plate.key}
              data-reveal
              className="tide-frame group relative h-[52vh] min-h-[340px] w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${images[plate.key]}?auto=format&fit=crop&w=1200&q=70`}
                alt={plate.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="text-label absolute bottom-5 left-5 z-10 text-[0.68rem] text-deep-foreground">
                {plate.label}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
