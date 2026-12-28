import { Mail, Phone } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcons";
import { site, tel, wa } from "@/lib/data";

// Call, WhatsApp and Email in a line at the bottom right of every page
export default function FloatingContact() {
  return (
    <div className="floating-contact">
      <ContactIcon label="Call" info={site.phone} href={tel}>
        <Phone size={22} fill="currentColor" />
      </ContactIcon>
      <ContactIcon label="WhatsApp" info={site.whatsapp} href={wa}>
        <SocialIcon name="WhatsApp" size={25} />
      </ContactIcon>
      <ContactIcon label="Email" info={site.email} href={`mailto:${site.email}`}>
        <Mail size={22} />
      </ContactIcon>
    </div>
  );
}

// Hexagon icon; the phone number or email slides out beside it on hover
function ContactIcon({ label, info, href, children }) {
  return (
    <a href={href} aria-label={`${label}: ${info}`} className="contact-link">
      <span className="contact-info">{info}</span>
      <span className="contact-hexagon">{children}</span>
    </a>
  );
}
