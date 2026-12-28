"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import HeaderShape from "@/components/ui/HeaderShape";
import useHeaderScroll from "@/components/ui/useHeaderScroll";
import { nav, services, site } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { scrolled, hidden } = useHeaderScroll();
  const pathname = usePathname();

  // Never hide the header while one of its menus is open
  const isHidden = hidden && !menuOpen && !servicesOpen;

  function closeMenus() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Close the menus after moving to another page
  useEffect(() => {
    closeMenus();
  }, [pathname]);

  return (
    <header className={`header ${isHidden ? "header-hidden" : ""}`}>
      <HeaderShape scrolled={scrolled} />

      <nav className="wrap relative flex items-center justify-between py-2">
        <Link href="/" onClick={closeMenus}>
          <Image
            src={site.logo}
            alt="TS Security"
            width={100}
            height={100}
            loading="eager"
            className="h-28 w-[100px] object-cover"
          />
        </Link>

        <button
          className="p-2 lg:hidden"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`header-menu ${menuOpen ? "header-menu-open" : ""}`}>
          <ul className="flex flex-col gap-4 lg:flex-row lg:gap-7">
            {nav.map(({ label, href }) => (
              <li key={href} className="relative flex flex-wrap items-center gap-1">
                <Link
                  href={href}
                  onClick={closeMenus}
                  className={`header-link ${pathname === href ? "header-link-active" : ""}`}
                >
                  {label}
                </Link>

                {href === "/#services" && (
                  <ServicesDropdown
                    isOpen={servicesOpen}
                    onToggle={() => setServicesOpen(!servicesOpen)}
                    onSelect={closeMenus}
                  />
                )}
              </li>
            ))}
          </ul>

          <Link href="/#contact" onClick={closeMenus} className="nav-btn">
            Get a Quote
            <ArrowRight size={18} />
          </Link>
        </div>
      </nav>
    </header>
  );
}

function ServicesDropdown({ isOpen, onToggle, onSelect }) {
  return (
    <>
      <button aria-label="Show services" aria-expanded={isOpen} onClick={onToggle}>
        <ChevronDown
          size={18}
          className={`services-arrow ${isOpen ? "services-arrow-open" : ""}`}
        />
      </button>

      <div className={`services-menu ${isOpen ? "services-menu-open" : ""}`}>
        <div className="overflow-hidden">
          <ul className="space-y-2 border border-gold bg-white p-3">
            {services.map(({ id, title }) => (
              <li key={id}>
                <Link href={`/#${id}`} onClick={onSelect} className="hover:text-gold">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
