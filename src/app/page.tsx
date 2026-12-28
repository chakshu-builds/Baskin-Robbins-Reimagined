import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/features/hero/HeroSection";
import { SignatureFlavoursSection } from "@/features/signature-flavours/SignatureFlavoursSection";
import ScoopStory from "@/features/scoop-story/ScoopStory";
import { CategoryCarouselSection } from "@/features/dessert-studio/components/CategoryCarouselSection";
import { PersonalizationSection } from "@/features/personalization/PersonalizationSection";
import { OffersCombosSection } from "@/features/offers/OffersCombosSection";
import { OurStorySection } from "@/features/our-story/OurStorySection";
import { OurProcessSection } from "@/features/our-process/OurProcessSection";
import { StoreLocatorSection } from "@/features/store-locator/StoreLocatorSection";
import { ClosingCtaSection } from "@/components/footer/ClosingCtaSection";
import { SiteFooter } from "@/components/footer/SiteFooter";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SignatureFlavoursSection />
        <ScoopStory />
        <CategoryCarouselSection />
        <PersonalizationSection />
        <OffersCombosSection />
        <OurStorySection />
        <OurProcessSection />
        <StoreLocatorSection />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
