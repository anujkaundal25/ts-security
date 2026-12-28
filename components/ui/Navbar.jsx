"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import HeaderShape from "@/components/ui/HeaderShape";
import MobileMenu from "@/components/ui/MobileMenu";
import ServicesButton from "@/components/ui/ServicesButton";
import useHeaderScroll from "@/components/ui/useHeaderScroll";
import { nav, services, site } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { scrolled, hidden, showHeader } = useHeaderScroll();
  const pathname = usePathname();

  // Never hide the header while one of its menus is open
  const isHidden = hidden && !menuOpen && !servicesOpen;

  function toggleServices() {
    setServicesOpen(!servicesOpen);
  }

  // The header stays in place, so the closing animation can be seen
  function closeMenus() {
    showHeader();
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
          aria-controls="mobile-menu"
          onClick={() => (menuOpen ? closeMenus() : setMenuOpen(true))}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className="header-menu">
          <ul className="flex gap-7">
            {nav.map(({ label, href }) => (
              <li key={href} className="relative flex items-center">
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
                    onToggle={toggleServices}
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

      <MobileMenu
        isOpen={menuOpen}
        servicesOpen={servicesOpen}
        pathname={pathname}
        onToggleServices={toggleServices}
        onSelect={closeMenus}
      />
    </header>
  );
}

function ServicesDropdown({ isOpen, onToggle, onSelect }) {
  return (
    <>
      <ServicesButton isOpen={isOpen} onClick={onToggle} />

      <div className={`services-menu ${isOpen ? "services-menu-open" : ""}`}>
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
    </>
  );
}
