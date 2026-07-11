import { SiteHeader } from "@/components/site-header";
import { HeroRibbon } from "@/components/sections/hero-ribbon";
import { IntroRibbon } from "@/components/sections/intro-ribbon";
import { GalleryRibbon } from "@/components/sections/gallery-ribbon";
import { MenuRibbon } from "@/components/sections/menu-ribbon";
import { PanoramaRibbon } from "@/components/sections/panorama-ribbon";
import { TrustRibbon } from "@/components/sections/trust-ribbon";
import { LocationRibbon } from "@/components/sections/location-ribbon";
import { ContactRibbon } from "@/components/sections/contact-ribbon";

// Real-world Adriatic / seafood photography (Unsplash), tinted uniformly by
// the .tide-frame treatment in globals.css so the sequence of ribbons reads
// as one coherent place rather than a stock-photo grab bag.
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1769623709172-31c17784b16d",
  panorama: "https://images.unsplash.com/photo-1780856036788-6223dc07cda0",
  location: "https://images.unsplash.com/photo-1779720987586-ef5ae270fe27",
  octopus: "https://images.unsplash.com/photo-1758448786233-2051ecd150c8",
  fish: "https://images.unsplash.com/photo-1624419845204-7a011c2c902c",
  shrimp: "https://images.unsplash.com/photo-1574788032365-69e929e3ec68",
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroRibbon image={IMAGES.hero} />
        <IntroRibbon />
        <GalleryRibbon
          images={{
            octopus: IMAGES.octopus,
            fish: IMAGES.fish,
            shrimp: IMAGES.shrimp,
          }}
        />
        <MenuRibbon />
        <PanoramaRibbon image={IMAGES.panorama} />
        <TrustRibbon />
        <LocationRibbon image={IMAGES.location} />
        <ContactRibbon />
      </main>
    </>
  );
}
