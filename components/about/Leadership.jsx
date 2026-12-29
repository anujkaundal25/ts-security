import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

// Replace the photo and its alt text with a real picture of the owner or manager
const photo = {
  src: "/images/team-bouncer.webp",
  alt: "Member of the TS Security team in a black suit",
};

export default function Leadership() {
  return (
    <section className="wrap pb-16 md:pb-24">
      <div className="leadership">
        <div className="p-7 sm:p-10 lg:py-16 xl:px-16">
          <Quote size={52} aria-hidden="true" className="rotate-180 fill-amber text-amber" />
          <h2 className="mt-5 mb-5 text-balance">
            Your safety is a promise we keep on every shift.
          </h2>
          <p className="max-w-xl leading-relaxed text-white/85">
            Our leadership stays involved from the first conversation to the end of the job. We
            choose the right people, brief them well and stay in touch with you throughout.
          </p>
          <Link href="/#contact" className="hero-btn hero-btn-gold mt-8">
            Talk to Our Team
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="leadership-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
