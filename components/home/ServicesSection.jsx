import { CornerSweep, Dots, Eyebrow } from "@/components/home/Decor";
import ServiceCard from "@/components/home/ServiceCard";
import { services } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="services" className="navy-section py-12">
      <CornerSweep className="top-0 left-0" />
      <CornerSweep className="top-0 right-0 -scale-x-100" />
      <Dots className="top-24 right-0" />

      <div className="wrap relative">
        <div className="mb-8 text-center">
          <Eyebrow centered>What We Offer</Eyebrow>
          <h2 className="mt-1 mb-1 text-4xl md:text-5xl">Our Services</h2>
          <p>Comprehensive security solutions for people, properties, businesses and events.</p>
        </div>

        <div className="grid3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
