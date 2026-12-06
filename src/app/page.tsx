import { LuxuryHero } from "@/components/hero/LuxuryHero";
import { VillaViewsSection } from "@/components/sections/VillaViewsSection";
import { AboutUsSection } from "@/components/sections/AboutUsSection";
import { DiscoverSpacesSection } from "@/components/sections/DiscoverSpacesSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ChatWithUsSection } from "@/components/sections/ChatWithUsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { NearbyAttractionsSection } from "@/components/sections/NearbyAttractionsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { PhoneGateModal } from "@/components/ui/PhoneGateModal";

export default function Home() {
  return (
    <main className="w-full bg-[#F2E8D8]">
      {/* Section 1: Scroll-driven cinematic villa hero */}
      <LuxuryHero />

      {/* Section 2: Warm Organic Luxury scrapbook collage — About Us */}
      <AboutUsSection />

      {/* Section 3: Interactive filmstrip — Views of the Villa */}
      <VillaViewsSection />

      {/* Section 4: Scrapbook category cards — Discover the Spaces */}
      <DiscoverSpacesSection />

      {/* Section 5: Location / Google Map (moved below Discover the Spaces) */}
      <LocationSection />

      {/* Section 6: Guest Reviews marquee & Google summary */}
      <ReviewsSection />

      {/* Quick Connect Strip: Enquire Packages & Price / Call Us Now */}
      <ChatWithUsSection />

      {/* Section 7: Nearby Attractions Bento Grid (before Contact) */}
      <NearbyAttractionsSection />

      {/* Section 8: Handcrafted scrapbook Contact & Enquiry section */}
      <ContactSection />

      {/* Section 9: Scrapbook Footer */}
      <FooterSection />

      {/* Phone Number Gate Modal (triggers on entering Section 2, closes only on submit) */}
      <PhoneGateModal />
    </main>
  );
}
