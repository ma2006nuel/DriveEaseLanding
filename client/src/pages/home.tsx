import Navigation from "@/components/ui/navigation";
import Hero from "@/components/sections/hero";
import FleetShowcase from "@/components/sections/fleet-showcase";
import WhyChooseUs from "@/components/sections/why-choose-us";
import HowItWorks from "@/components/sections/how-it-works";
import Testimonials from "@/components/sections/testimonials";
import SpecialOffers from "@/components/sections/special-offers";
import CTABanner from "@/components/sections/cta-banner";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <FleetShowcase />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <SpecialOffers />
      <CTABanner />
      <Footer />
    </div>
  );
}
