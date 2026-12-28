import { site } from "@/lib/data";

// Shows mapQuery from lib/data.js, or the address when mapQuery is empty
export default function OfficeMap({ className = "h-72 w-full" }) {
  const place = site.mapQuery || site.address;
  if (!place) return null;

  return (
    <iframe
      title="Office map"
      loading="lazy"
      className={className}
      src={`https://maps.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
    />
  );
}
