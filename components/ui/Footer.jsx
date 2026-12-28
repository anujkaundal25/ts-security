import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CornerCurve } from "@/components/home/Decor";
import SocialIcon from "@/components/ui/SocialIcons";
import { nav, services, site, tel, wa } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="navy-section text-sm">
      <div className="relative border-b border-gold">
        <CornerCurve className="right-0 h-14 w-40 lg:h-24 lg:w-72" />

        <div className="wrap relative grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.4fr_1.2fr] lg:gap-0">
          <div className="lg:pr-8">
            <div className="flex items-center gap-4">
              <Image
                src={site.logo}
                alt=""
                width={80}
                height={80}
                className="h-18 w-18 rounded-md bg-white object-contain p-1"
              />
              {/* <p className="font-display text-2xl font-bold">
                TS <span className="text-amber">Security</span>
              </p> */}
            </div>
            <p className="mt-4 mb-5 max-w-72 text-base">
              Bouncers and security services for events, businesses and homes.
            </p>
            <a href={wa} className="whatsapp-btn">
              <SocialIcon name="WhatsApp" size={22} />
              WhatsApp us
            </a>
          </div>

          <FooterColumn title="Quick Links">
            {nav.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-amber">
                  · {label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Our Services">
            {services.map(({ id, title }) => (
              <li key={id}>
                <Link href={`/services#${id}`} className="hover:text-amber">
                  {title}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Get in Touch">
            <li>
              <a href={tel} className="footer-link">
                <Phone size={19} className="shrink-0 fill-amber text-amber" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="footer-link">
                <Mail size={20} className="shrink-0 text-amber" />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={20} className="shrink-0 fill-amber text-midnight" />
              {site.address}
            </li>
          </FooterColumn>
        </div>
      </div>

      <div className="wrap relative flex flex-wrap items-center justify-between gap-4 py-5">
        <p>© 2026 TS Security. All Rights Reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          Follow Us:
          {Object.entries(site.social).map(([name, url]) => (
            <SocialLink key={name} name={name} url={url} />
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div className="lg:border-l lg:border-white/25 lg:px-8">
      <h3 className="mb-3 text-lg text-amber">{title}</h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

// Becomes a link once its address is set in lib/data.js
function SocialLink({ name, url }) {
  const icon = <SocialIcon name={name} size={18} />;
  if (!url) return <span className="social-circle">{icon}</span>;

  return (
    <a href={url} aria-label={name} className="social-circle hover:text-amber">
      {icon}
    </a>
  );
}
