import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CircleCheck,
  Crown,
  House,
  LockKeyhole,
  Martini,
} from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import NavyCards from "@/components/ui/NavyCards";
import SectionTitle from "@/components/ui/SectionTitle";
import SlantedPhoto from "@/components/ui/SlantedPhoto";
import { industries, services } from "@/lib/data";

const description =
  "Security guards, gunmen, bouncers, personal security, PSO and personal assistants.";

export const metadata = {
  title: "Services",
  description,
  openGraph: { title: "Services | TS Security", description },
};

// Same order as "industries" in lib/data.js
const industryIcons = [CalendarDays, Martini, Building2, House, Crown, LockKeyhole];

export default function ServicesPage() {
  return (
    <>
      <Hero photo="services" title="Our Services" sub="Security for events, businesses, homes and individuals." />

      <section className="wrap sec">
        <SectionTitle badge="What We Offer" centered>
          Security That Fits Your Needs
        </SectionTitle>
        <div className="mt-14 space-y-16 md:space-y-20">
          {services.map((service, index) => (
            <Service key={service.id} photoFirst={index % 2 === 1} {...service} />
          ))}
        </div>
      </section>

      <NavyCards
        badge="Who We Protect"
        title="Industries We Protect"
        text="Security solutions tailored for a wide range of sectors."
        items={industries.map((name, index) => ({ name, Icon: industryIcons[index] }))}
      />
      <CTA light />
    </>
  );
}

// photoFirst: the photo is on the left on large screens
function Service({ id, title, text, duties, photo, photoFirst }) {
  return (
    <article id={id} className="grid items-center gap-10 lg:grid-cols-2 xl:gap-20">
      <div>
        <h3 className="text-balance md:text-3xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-navy/80">{text}</p>
        <ul className="mt-6 space-y-3">
          {duties.map((duty) => (
            <li key={duty} className="flex items-center gap-3">
              <CircleCheck size={24} aria-hidden="true" className="shrink-0 text-gold" />
              {duty}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={`/services/${id}`} className="hero-btn hero-btn-gold">
            Learn More
            <ArrowRight size={18} />
          </Link>
          <Link href="/contact" className="hero-btn">
            Get a Quote
          </Link>
        </div>
      </div>

      <div className={photoFirst ? "lg:order-first" : ""}>
        <SlantedPhoto id={id} {...photo} />
      </div>
    </article>
  );
}
