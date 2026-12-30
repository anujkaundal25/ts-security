import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { CornerCurve, ShieldOutline } from "@/components/home/Decor";
import { tel } from "@/lib/data";

// light: white version with gold curves (About page)
export default function CTA({ light }) {
  return (
    <section className={`cta ${light ? "cta-light" : ""}`}>
      {light ? (
        <>
          <CornerCurve className="left-0 h-20 w-40 -scale-x-100 lg:h-36 lg:w-80" />
          <CornerCurve className="right-0 h-20 w-40 lg:h-36 lg:w-80" />
        </>
      ) : (
        <>
          <Image
            src="/images/real/tall-hotel.webp"
            alt=""
            width={860}
            height={1004}
            className="cta-guard"
          />
          <CornerCurve className="left-0 h-10 w-40 -scale-x-100" />
          <ShieldOutline className="top-1/2 right-[6%] w-32 -translate-y-1/2" />
        </>
      )}

      <div className="wrap open-card relative">
        <h2 className="mb-3 md:text-4xl">Looking for Professional Security Services?</h2>
        <p>Let TS Security protect what matters most to you.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 sm:gap-6">
          <Link href="/contact" className="cta-btn cta-btn-gold">
            Contact Us
            <ArrowRight size={18} />
          </Link>
          <a href={tel} className="cta-btn">
            <Phone size={17} fill="currentColor" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
