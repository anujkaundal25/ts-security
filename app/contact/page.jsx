import { Phone } from "lucide-react";
import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import OfficeLocation from "@/components/OfficeLocation";
import { CornerCurve } from "@/components/home/Decor";
import LightWaves from "@/components/ui/LightWaves";
import SectionTitle from "@/components/ui/SectionTitle";
import SocialIcon from "@/components/ui/SocialIcons";
import { tel, wa } from "@/lib/data";

const description = "Request a security quote from TS Security.";

export const metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact | TS Security", description },
};

export default function ContactPage() {
  return (
    <>
      <Hero
        photo="stadium-arms-crossed"
        title="Get In Touch With TS Security"
        sub="Tell us your security requirements. Our team is ready to help."
      />

      <section className="wrap grid gap-6 py-12 md:py-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-3xl border border-amber bg-white p-5 shadow-lg shadow-navy/5 sm:p-8">
          <p className="about-badge bg-amber/25">Contact Us</p>
          <h2 className="mt-3 mb-2 text-3xl md:text-4xl">Contact Information</h2>
          <p className="text-navy/80">Reach out to us directly through call, email or visit.</p>

          <ContactDetails full className="contact-list" />

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a href={tel} className="hero-btn hero-btn-gold justify-center">
              <Phone size={17} fill="currentColor" />
              Call Now
            </a>
            <a href={wa} className="hero-btn justify-center">
              <SocialIcon name="WhatsApp" size={19} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="quote-card">
          <Shield />
          <CornerCurve className="right-0 h-12 w-64" />
          <p className="about-badge self-start bg-amber text-navy">Free Quote</p>
          <h2 className="mt-3 mb-2 text-3xl md:text-4xl">Request a Quote</h2>
          <p className="mb-6 text-white/85 sm:pr-28">
            Share your requirements and we&apos;ll get back to you shortly.
          </p>
          <ContactForm marked />
        </div>
      </section>

      <section className="work">
        <LightWaves />
        <div className="wrap relative">
          <SectionTitle badge="Find Us" centered>
            Our Location
          </SectionTitle>
          <p className="mt-5 text-center text-navy/80">
            Visit our office or find us on the map below.
          </p>
          <OfficeLocation />
        </div>
      </section>
    </>
  );
}

// Faint shield in the corner of the quote card
function Shield() {
  return (
    <svg
      viewBox="0 0 302 368"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      aria-hidden="true"
      className="absolute top-6 right-6 hidden w-24 text-white/20 sm:block"
    >
      <path d="M151 10Q100 56 10 60V170Q10 290 151 358 292 290 292 170V60Q202 56 151 10Z" strokeWidth="16" />
      <path d="M151 62Q118 94 52 97V172Q52 260 151 307 250 260 250 172V97Q184 94 151 62Z" strokeWidth="10" />
    </svg>
  );
}
