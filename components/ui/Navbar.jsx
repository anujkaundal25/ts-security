"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { serviceIcons } from "@/components/home/Icons";
import HeaderShape from "@/components/ui/HeaderShape";
import MobileMenu from "@/components/ui/MobileMenu";
import ServicesButton from "@/components/ui/ServicesButton";
import useHeaderScroll from "@/components/ui/useHeaderScroll";
import { isActive, nav, services, site } from "@/lib/data";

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

  // The services list opens while the mouse is over "Services" (touch screens use the arrow)
  function hoverServices(event, isOver) {
    if (event.pointerType === "mouse") setServicesOpen(isOver);
  }

  // With a mouse the list is already open, so a click on the arrow must not close it
  function clickServices(event) {
    if (event.nativeEvent.pointerType === "mouse") setServicesOpen(true);
    else toggleServices();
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
          <ul className="flex gap-4 whitespace-nowrap xl:gap-7">
            {nav.map(({ label, href }) => (
              <li
                key={href}
                className="relative flex items-center"
                {...(href === "/services" && {
                  onPointerEnter: (event) => hoverServices(event, true),
                  onPointerLeave: (event) => hoverServices(event, false),
                })}
              >
                <Link
                  href={href}
                  onClick={closeMenus}
                  className={`header-link ${isActive(href, pathname) ? "header-link-active" : ""}`}
                >
                  {label}
                </Link>

                {href === "/services" && (
                  <ServicesDropdown
                    isOpen={servicesOpen}
                    pathname={pathname}
                    onToggle={clickServices}
                    onSelect={closeMenus}
                  />
                )}
              </li>
            ))}
          </ul>

          <Link href="/contact" onClick={closeMenus} className="nav-btn">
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

function ServicesDropdown({ isOpen, pathname, onToggle, onSelect }) {
  return (
    <>
      <ServicesButton isOpen={isOpen} onClick={onToggle} />

      <div className={`services-menu ${isOpen ? "services-menu-open" : ""}`}>
        <ul className="space-y-1 rounded-2xl border border-amber bg-white p-3 shadow-xl shadow-navy/20">
          {services.map(({ id, title }) => {
            const Icon = serviceIcons[id];
            const href = `/services/${id}`;
            return (
              <li key={id}>
                <Link
                  href={href}
                  onClick={onSelect}
                  className={`flex items-center gap-4 rounded-xl p-2.5 transition duration-300 hover:bg-amber/20 ${pathname === href ? "bg-amber/20" : ""}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-midnight text-amber">
                    <Icon className="h-6 w-6" />
                  </span>
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
