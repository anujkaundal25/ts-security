import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";

// Navy section: title and guard photo on the left, outlined icon cards on the right
export default function NavyCards({ badge, title, text, items }) {
  return (
    <section className="navy-section">
      <Image
        src="/images/real/tall-hotel.webp"
        alt=""
        width={860}
        height={1004}
        unoptimized
        className="values-guard"
      />

      <div className="wrap relative grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
        <div className="lg:min-h-96">
          <SectionTitle badge={badge} dark>
            {title}
          </SectionTitle>
          <p className="mt-5 max-w-sm text-white/85">{text}</p>
        </div>

        <ul className="grid grid-cols-2 gap-4 self-center md:grid-cols-3 lg:gap-6">
          {items.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/30 bg-midnight/60 px-2 py-9 text-center transition duration-600 hover:scale-105 hover:border-amber"
            >
              <Icon size={48} strokeWidth={1.75} aria-hidden="true" className="text-amber" />
              <h3 className="max-w-44 text-base text-balance sm:text-xl">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
