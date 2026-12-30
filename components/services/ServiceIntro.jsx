import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SlantedPhoto from "@/components/ui/SlantedPhoto";
import { tel } from "@/lib/data";

// First section of a service page. photoFirst: the photo is on the left on large screens
// fullPhoto: shows the whole photo (needs width and height), for groups that reach its edges
export default function ServiceIntro({ badge, title, text, duties, photo, photoFirst, fullPhoto }) {
  return (
    <section className="wrap sec grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
      <div>
        <SectionTitle badge={badge}>{title}</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">{text}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {duties.map((duty) => (
            <li
              key={duty}
              className="flex items-center gap-2 rounded-xl border border-navy/10 bg-white px-4 py-2.5 font-semibold shadow-md shadow-navy/5"
            >
              <CircleCheck size={20} aria-hidden="true" className="shrink-0 text-gold" />
              {duty}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="hero-btn hero-btn-gold">
            Get a Free Quote
            <ArrowRight size={18} />
          </Link>
          <a href={tel} className="hero-btn">
            <Phone size={17} fill="currentColor" />
            Call Now
          </a>
        </div>
      </div>

      <div className={photoFirst ? "lg:order-first" : ""}>
        {fullPhoto ? (
          <div className="bouncer-event-photo mx-3 sm:mx-4">
            <Image
              {...photo}
              alt={photo.alt}
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative h-auto w-full rounded-2xl"
            />
          </div>
        ) : (
          <SlantedPhoto id="service" {...photo} />
        )}
      </div>
    </section>
  );
}
