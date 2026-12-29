"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import OfficeMap from "@/components/OfficeMap";
import { site } from "@/lib/data";

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

// Map with the address card and an office label in the middle (Contact page)
export default function OfficeLocation() {
  const box = useRef(null);
  const [mapUsed, setMapUsed] = useState(false);

  // The label cannot move with the map, so it hides once the visitor clicks into the map
  useEffect(() => {
    function handleBlur() {
      if (box.current?.contains(document.activeElement)) setMapUsed(true);
    }

    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, []);

  return (
    <div
      ref={box}
      className="relative mt-10 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-lg shadow-navy/10"
    >
      <div className="flex gap-4 bg-white p-5 md:absolute md:top-2 md:left-2 md:z-10 md:w-88 md:rounded-2xl md:p-6 md:shadow-lg md:shadow-navy/20">
        <Pin />
        <div>
          <h3 className="text-xl">{site.mapQuery.split(",")[0]}</h3>
          <p className="mt-1 text-sm leading-relaxed text-navy/80">{site.address}</p>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-4 inline-flex items-center gap-3 rounded-md bg-midnight! px-5 py-2.5 text-sm font-semibold text-white"
          >
            Open in Maps
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="relative">
        <OfficeMap className="block h-96 w-full" />
        {!mapUsed && (
          <div className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-white py-1.5 pr-6 pl-1.5 shadow-lg shadow-navy/30 md:flex">
            <Pin />
            <p className="text-xs leading-snug">
              <strong className="block text-sm">TS Security</strong>
              Our Office
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Pin() {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber text-midnight">
      <MapPin size={22} aria-hidden="true" />
    </span>
  );
}
