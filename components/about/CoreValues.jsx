import Image from "next/image";
import { BadgeCheck, ClipboardCheck, Clock, Handshake, Medal, Scale } from "lucide-react";
import SectionTitle from "@/components/about/SectionTitle";

const values = [
  { name: "Integrity", Icon: Scale },
  { name: "Discipline", Icon: Clock },
  { name: "Professionalism", Icon: BadgeCheck },
  { name: "Responsibility", Icon: ClipboardCheck },
  { name: "Trust", Icon: Handshake },
  { name: "Commitment", Icon: Medal },
];

export default function CoreValues() {
  return (
    <section className="navy-section">
      <Image
        src="/images/footer-guard.webp"
        alt=""
        width={861}
        height={1005}
        unoptimized
        className="values-guard"
      />

      <div className="wrap relative grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
        <div className="lg:min-h-96">
          <SectionTitle badge="The Standard" dark>
            Our Core Values
          </SectionTitle>
          <p className="mt-5 max-w-sm text-white/85">
            Six non-negotiable principles that guide every guard, supervisor, and deployment.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-4 self-center md:grid-cols-3 lg:gap-6">
          {values.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/30 bg-midnight/60 px-2 py-9 text-center transition duration-600 hover:scale-105 hover:border-amber"
            >
              <Icon size={48} strokeWidth={1.75} aria-hidden="true" className="text-amber" />
              <h3 className="text-base sm:text-xl">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
