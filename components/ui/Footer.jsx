import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { CornerCurve } from "@/components/home/Decor";
import EmailText from "@/components/ui/EmailText";
import SocialIcon from "@/components/ui/SocialIcons";
import { mapsLink, nav, services, site, tel, tel2 } from "@/lib/data";

// Services have their own column, so they are left out here
const quickLinks = [
  ...nav.filter(({ label }) => label !== "Services"),
  { label: "Gallery", href: "/gallery" },
];

export default function Footer() {
  return (
    <footer className="navy-section text-sm">
      <div className="relative border-b border-gold">
        <CornerCurve className="right-0 h-14 w-40 lg:h-24 lg:w-72" />

        <div className="wrap relative grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.4fr_1.2fr] lg:gap-0">
          <div className="lg:pr-8">
            <Link href="/" className="inline-block">
              <Image
                src={site.logo}
                alt="TS Security home"
                width={80}
                height={80}
                className="h-35 w-35 rounded-md bg-white object-cover p-1"
              />
              {/* <p className="font-display text-2xl font-bold">
                TS <span className="text-amber">Security</span>
              </p> */}
            </Link>
            <p className="mt-4 mb-5 max-w-72 text-base">
              Bouncers and security services for events, businesses and homes.
            </p>
            <div className="flex gap-3">
              {Object.entries(site.social).map(([name, url]) => (
                <SocialLink key={name} name={name} url={url} />
              ))}
            </div>
          </div>

          <FooterColumn title="Quick Links">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <ArrowLink href={href}>{label}</ArrowLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Our Services">
            {services.map(({ id, title }) => (
              <li key={id}>
                <ArrowLink href={`/services/${id}`}>{title}</ArrowLink>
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
              <a href={tel2} className="footer-link">
                <Phone size={19} className="shrink-0 fill-amber text-amber" />
                {site.phone2}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="footer-link">
                <Mail size={20} className="shrink-0 text-amber" />
                {site.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email2}`} className="footer-link">
                <Mail size={20} className="shrink-0 text-amber" />
                <EmailText email={site.email2} />
              </a>
            </li>
            <li>
              <a href={mapsLink} className="footer-link items-start!">
                <MapPin size={20} className="mt-0.5 shrink-0 fill-amber text-midnight" />
                {site.address}
              </a>
            </li>
          </FooterColumn>
        </div>
      </div>

      <div className="wrap relative flex flex-wrap items-center justify-between gap-4 py-5">
        <p>© 2026 TS Security. All Rights Reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/privacy-policy" className="hover:text-amber">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-amber">
            Terms & Conditions
          </Link>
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

// On hover an arrow slides in and the text moves aside for it
function ArrowLink({ href, children }) {
  return (
    <Link href={href} className="arrow-link">
      <ArrowRight size={15} aria-hidden="true" />
      <span>{children}</span>
    </Link>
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
