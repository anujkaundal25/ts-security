import HomeHero from "@/components/home/HomeHero";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import ContactSection from "@/components/home/ContactSection";
import CTA from "@/components/home/CTA";

// The header and footer are in app/layout.js; the stats bar is inside HomeHero
export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <IndustriesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <CTA />
    </>
  );
}
