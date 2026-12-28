import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import OfficeMap from "@/components/OfficeMap";
import { site, tel, wa } from "@/lib/data";

const description = "Request a security quote from TS Security.";

export const metadata = {
  title: "Contact",
  description,
  openGraph: { title: "Contact | TS Security", description },
};

const details = [
  { label: "Phone", value: site.phone, placeholder: "Your Phone Number" },
  { label: "WhatsApp", value: site.whatsapp, placeholder: "Your WhatsApp Number" },
  { label: "Email", value: site.email, placeholder: "Your Email Address" },
  { label: "Address", value: site.address, placeholder: "Your Office Address" },
  { label: "Working Hours", value: site.hours, placeholder: "Your Working Hours" },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Get In Touch With TS Security"
        sub="Tell us your security requirements. Our team is ready to help."
      />

      <div className="wrap sec grid gap-10 md:grid-cols-2">
        <div>
          <h2>Contact information</h2>
          {details.map(({ label, value, placeholder }) => (
            <p key={label} className="mb-2">
              <b>{label}:</b> {value || `[${placeholder}]`}
            </p>
          ))}

          <div className="flex gap-3 my-6">
            <a href={tel} className="btn">
              Call
            </a>
            <a href={wa} className="btn">
              WhatsApp
            </a>
          </div>

          <OfficeMap />
        </div>

        <ContactForm />
      </div>
    </>
  );
}
