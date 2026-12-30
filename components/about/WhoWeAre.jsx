import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MissionIcon, VisionIcon } from "@/components/ui/GoalIcons";
import SectionTitle from "@/components/ui/SectionTitle";
import SlantedPhoto from "@/components/ui/SlantedPhoto";

const goals = [
  {
    title: "Our Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
    Icon: MissionIcon,
  },
  {
    title: "Our Vision",
    text: "To be a security partner that clients trust and recommend.",
    Icon: VisionIcon,
  },
];

export default function WhoWeAre() {
  return (
    <section className="wrap sec">
      <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
        <div>
          <SectionTitle badge="Who We Are">
            Disciplined protection for the moments and spaces that matter most.
          </SectionTitle>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">
            TS Security provides bouncers and security services for events, businesses, residences
            and individuals, built on preparation, presence and accountability.
          </p>
          <Link href="#how-we-work" className="hero-btn hero-btn-gold mt-8">
            Get to Know Us
            <ArrowRight size={18} />
          </Link>
        </div>

        <SlantedPhoto
          id="who"
          src="/images/why-event-security.webp"
          alt="Security officer watching over a crowd at an event"
          top={-55}
          height={699}
        />
      </div>

      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {goals.map(({ title, text, Icon }) => (
          <li
            key={title}
            className="flex items-center gap-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-md shadow-navy/5 sm:p-8"
          >
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-gold">
              <Icon size={54} />
            </span>
            <div>
              <h3 className="mb-1">{title}</h3>
              <p className="leading-relaxed text-navy/80">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
