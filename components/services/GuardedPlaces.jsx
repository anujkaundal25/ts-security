import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";

const places = [
  {
    name: "Homes & housing societies",
    image: "/images/gallery-security-guard.webp",
    text: "The guard knows the residents, calls the flat before letting a visitor in and keeps an eye on parked vehicles.",
  },
  {
    name: "Offices & shops",
    image: "/images/gallery-corporate-towers.webp",
    text: "One guard greets visitors at the reception, checks passes and makes sure everything is locked after closing.",
  },
  {
    name: "Warehouses & sites",
    image: "/images/gallery-cctv-camera.webp",
    text: "Vehicles and goods are noted on the way in and out, and the boundary is walked through the night.",
  },
  {
    name: "Events & functions",
    image: "/images/gallery-event-arena.webp",
    text: "Guards cover the gates, the parking and the back entrance, so guests see order from the moment they arrive.",
  },
];

// Photo panels: the one under the mouse opens wide and shows its text (styles in globals.css).
// On phones all panels are open.
export default function GuardedPlaces() {
  return (
    <section className="wrap pt-16 md:pt-24">
      <SectionTitle badge="Where We Work" centered>
        What a Guard Does at Your Place
      </SectionTitle>
      <ul className="places">
        {places.map(({ name, image, text }) => (
          <li key={name} tabIndex={0} className="place">
            <Image src={image} alt="" fill unoptimized className="object-cover" />
            <div className="place-text">
              <h3 className="text-2xl leading-tight lg:text-lg xl:text-xl">{name}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
