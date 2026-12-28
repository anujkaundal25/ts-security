import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import ServiceCard from "@/components/ServiceCard";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import { services } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="sec">
        <div className="wrap">
          <h2>Our Services</h2>
          <div className="grid3">
            {services.map((service) => (
              <ServiceCard key={service.id} s={service} />
            ))}
          </div>
        </div>
      </section>

      <AboutSection />

      <WhyChooseUs />

      <section className="sec">
        <div className="wrap">
          <h2>Gallery</h2>
          <Gallery preview />
          <Link href="/gallery" className="btn mt-8">
            View Full Gallery
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}
