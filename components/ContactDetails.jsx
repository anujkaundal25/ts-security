import { Clock, Mail, MapPin, Phone } from "lucide-react";
import EmailText from "@/components/ui/EmailText";
import SocialIcon from "@/components/ui/SocialIcons";
import { mapsLink, site, tel, tel2, wa } from "@/lib/data";

const WhatsApp = ({ size }) => <SocialIcon name="WhatsApp" size={size} />;

// Rows without a value in lib/data.js are left out
const details = [
  { label: "Call Us", value: site.phone, href: tel, Icon: Phone },
  { label: "Alternate Number", value: site.phone2, href: tel2, Icon: Phone },
  { label: "WhatsApp", value: site.whatsapp, href: wa, Icon: WhatsApp, fullOnly: true },
  { label: "Email Us", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  {
    label: "Alternate Email",
    value: site.email2 && <EmailText email={site.email2} />,
    href: `mailto:${site.email2}`,
    Icon: Mail,
  },
  { label: "Visit Us", value: site.address, href: mapsLink, Icon: MapPin },
  { label: "Working Hours", value: site.hours, Icon: Clock, fullOnly: true },
].filter(({ value }) => value);

// full: also lists WhatsApp and the working hours (Contact page)
export default function ContactDetails({ full, className = "" }) {
  return (
    <ul className={className}>
      {details
        .filter(({ fullOnly }) => full || !fullOnly)
        .map(({ label, value, href, Icon }) => (
          <li key={label} className="open-card flex items-start gap-4">
            <span className="contact-icon">
              <Icon size={22} />
            </span>
            <p className="min-w-0">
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
  );
}
