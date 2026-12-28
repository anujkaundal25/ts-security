"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, services, site } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  function closeMenus() {
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Close the menus after moving to another page
  useEffect(() => {
    closeMenus();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-white/80 text-navy backdrop-blur-lg">
      <nav className="wrap flex flex-wrap items-center justify-between py-2">
        <Link href="/">
          <Image
            src={site.logo}
            alt="TS Security"
            width={100}
            height={100}
            loading="eager"
            className="h-25 w-[90px] object-contain"
          />
        </Link>

        <button
          className="lg:hidden p-2"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <ul
          className={`${menuOpen ? "flex" : "hidden"} max-h-[75vh] overflow-y-auto w-full flex-col gap-4 py-4 font-semibold lg:flex lg:w-auto lg:flex-row lg:items-center lg:overflow-visible lg:py-0`}
        >
          {nav.map(({ label, href }) => {
            const hasDropdown = href === "/services";

            return (
              <li key={href} className="relative">
                <span className="flex items-center gap-1">
                  <Link href={href} className={pathname === href ? "text-gold" : "hover:text-gold"}>
                    {label}
                  </Link>
                  {hasDropdown && (
                    <button
                      aria-label="Show services"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen(!servicesOpen)}
                    >
                      <ChevronDown size={16} />
                    </button>
                  )}
                </span>

                {hasDropdown && servicesOpen && (
                  <ul className="bg-white border border-gold p-3 space-y-2 lg:absolute lg:w-64 lg:top-9">
                    {services.map((service) => (
                      <li key={service.id}>
                        <Link
                          href={`/services#${service.id}`}
                          onClick={closeMenus}
                          className="hover:text-gold"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}

          <li>
            <Link href="/contact" className="nav-btn">
              Get a Quote
              <ArrowRight size={17} />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
