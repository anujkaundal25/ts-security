import { Phone } from "lucide-react";
import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import OfficeMap from "@/components/OfficeMap";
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
        title="Get In Touch With TS Security"
        sub="Tell us your security requirements. Our team is ready to help."
      />

      <div className="wrap sec grid items-start gap-10 lg:grid-cols-2 xl:gap-16">
        <div>
          <h2>Contact information</h2>
          <ContactDetails full className="grid gap-6 sm:grid-cols-2" />

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={tel} className="btn">
              <Phone size={17} fill="currentColor" />
              Call
            </a>
            <a href={wa} className="btn">
              <SocialIcon name="WhatsApp" size={19} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="contact-card open-card">
          <h2 className="mb-5 text-2xl md:text-3xl">Request a quote</h2>
          <ContactForm />
        </div>
      </div>

      <OfficeMap className="block h-96 w-full bg-[#f3f6fa]" />
    </>
  );
}
