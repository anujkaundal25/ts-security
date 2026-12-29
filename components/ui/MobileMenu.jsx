import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServicesButton from "@/components/ui/ServicesButton";
import { isActive, nav, services } from "@/lib/data";

// Phone menu that unfolds like a paper calendar: every row is one folded panel
export default function MobileMenu({ isOpen, servicesOpen, pathname, onToggleServices, onSelect }) {
  const servicesIndex = nav.findIndex(({ href }) => href === "/#services");

  function renderLink({ label, href }, index) {
    return (
      <FoldPanel key={href} index={index} isOpen={isOpen}>
        <Link
          href={href}
          onClick={onSelect}
          className={`header-link ${isActive(href, pathname) ? "header-link-active" : ""}`}
        >
          {label}
        </Link>
        {index === servicesIndex && (
          <ServicesButton isOpen={servicesOpen} onClick={onToggleServices} />
        )}
      </FoldPanel>
    );
  }

  return (
    <ul id="mobile-menu" className="fold-menu">
      {nav.slice(0, servicesIndex + 1).map(renderLink)}

      {services.map(({ id, title }, index) => (
        <FoldPanel key={id} index={index} isOpen={isOpen && servicesOpen} className="fold-service">
          <Link href={`/services/${id}`} onClick={onSelect} className={pathname === `/services/${id}` ? "text-gold" : "hover:text-gold"}>
            {title}
          </Link>
        </FoldPanel>
      ))}

      {nav
        .slice(servicesIndex + 1)
        .map((item, index) => renderLink(item, servicesIndex + 1 + index))}

      <FoldPanel index={nav.length} isOpen={isOpen}>
        <Link href="/#contact" onClick={onSelect} className="nav-btn">
          Get a Quote
          <ArrowRight size={18} />
        </Link>
      </FoldPanel>
    </ul>
  );
}

// Panels fold in pairs: the first folds back from its top edge, the second from its bottom edge
function FoldPanel({ index, isOpen, className = "", children }) {
  const side = index % 2 === 0 ? "fold-top" : "fold-bottom";

  return (
    <li
      className={`fold ${side} ${isOpen ? "fold-open" : ""}`}
      style={{ "--pair": Math.floor(index / 2) }}
    >
      <div className={`fold-paper ${className}`}>{children}</div>
    </li>
  );
}
