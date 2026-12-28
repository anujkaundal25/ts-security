import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import ServiceCard from "@/components/home/ServiceCard";
import { services } from "@/lib/data";

const description =
  "Security guards, gunmen, bouncers, personal security, PSO and personal assistants.";

export const metadata = {
  title: "Services",
  description,
  openGraph: { title: "Services | TS Security", description },
};

export default function ServicesPage() {
  return (
    <>
      <Hero title="Our Services" sub="Security for events, businesses, homes and individuals." />
      <div className="wrap sec grid3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} full />
        ))}
      </div>
      <CTA />
    </>
  );
}
