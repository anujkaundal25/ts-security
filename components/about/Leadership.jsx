import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

// Replace the photo and its alt text with a real picture of the owner or manager
const photo = {
  src: "/images/gallery-security-guard.webp",
  alt: "TS Security guard in a cap and sunglasses",
};

export default function Leadership() {
  return (
    <section className="wrap pb-16 md:pb-24">
      <div className="leadership">
        <div className="p-7 sm:p-10 lg:py-16 xl:px-16">
          <Quote size={52} aria-hidden="true" className="rotate-180 fill-amber text-amber" />
          <h2 className="mt-5 mb-5 text-balance">
            Your safety is a promise we keep on <span className="text-amber">every shift.</span>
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

        {/* The gold behind the photo shows as a slanted band */}
        <div className="leadership-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={1116}
            height={837}
            unoptimized
            className="absolute inset-0 h-full w-full object-cover object-[60%_0]"
          />
        </div>
      </div>
    </section>
  );
}
