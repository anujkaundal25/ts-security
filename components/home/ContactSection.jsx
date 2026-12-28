import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import OfficeMap from "@/components/OfficeMap";
import { site, tel } from "@/lib/data";

const details = [
  { label: "Call Us", value: site.phone, href: tel, Icon: Phone },
  { label: "Email Us", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: "Visit Us", value: site.address, Icon: MapPin },
].filter(({ value }) => value);

export default function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-8 flex items-start gap-3">
            <MapPin size={42} className="shrink-0 fill-[#e3a636] text-white" />
            <div>
              <h2 className="mb-1 text-2xl uppercase md:text-3xl">Contact & Location</h2>
              <p>Tell us your security needs, and we&apos;ll get back to you shortly.</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-[auto_1fr] xl:gap-12">
            <ul className="space-y-7">
              {details.map(({ label, value, href, Icon }) => (
                <li key={label} className="open-card flex items-center gap-4">
                  <span className="contact-icon">
                    <Icon size={22} />
                  </span>
                  <p className="sm:max-w-44">
                    <strong className="block">{label}</strong>
                    {href ? (
                      <a href={href} className="hover:text-gold">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <OfficeMap className="open-image h-72 w-full rounded-2xl border border-gold/30" />
          </div>
        </div>

        <div className="contact-card open-card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
