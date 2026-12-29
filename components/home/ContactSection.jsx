import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import OfficeMap from "@/components/OfficeMap";
import { Eyebrow } from "@/components/home/Decor";

export default function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Contact Us</Eyebrow>
          <h2 className="mt-3 mb-3">Contact & Location</h2>
          <p className="mb-8 text-navy/80">
            Tell us your security needs, and we&apos;ll get back to you shortly.
          </p>

          <div className="grid gap-8 sm:grid-cols-2">
            <ContactDetails className="space-y-6" />
            <OfficeMap className="open-image h-72 w-full sm:h-full rounded-2xl border border-gold/30" />
          </div>
        </div>

        <div className="contact-card open-card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
