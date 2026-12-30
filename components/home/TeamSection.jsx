import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Eyebrow } from "@/components/home/Decor";

const team = [
  {
    role: "Security Guards",
    text: "Gate duty and patrolling",
    image: "/images/real/collage-left.webp",
    alt: "Two TS Security guards in black jackets",
  },
  {
    role: "Bouncers",
    text: "Venues and events",
    image: "/images/real/wide-bouncers.webp",
    alt: "TS Security bouncers at a wedding entrance",
  },
  {
    role: "Personal Security Officers",
    text: "Escort and travel support",
    image: "/images/real/wide-hotel.webp",
    alt: "Four TS Security officers outside a hotel",
  },
];

const standards = [
  "Briefed on conduct, access control and emergency response",
  "Punctual, in proper uniform and courteous on every shift",
  "Matched to the demands of each assignment",
];

export default function TeamSection() {
  return (
    <section className="team">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <Eyebrow>Our People</Eyebrow>
          <h2 className="mt-3 mb-4 text-4xl md:text-5xl">
            Our Security <span className="gold-text">Team</span>
          </h2>
          <p>Disciplined, well-briefed personnel for every kind of assignment.</p>

          <ul className="mt-5 space-y-2.5">
            {standards.map((standard) => (
              <li key={standard} className="flex items-start gap-2.5">
                <CircleCheck size={20} className="mt-0.5 shrink-0 text-amber" />
                {standard}
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-5 sm:grid-cols-3">
          {team.map(({ role, text, image, alt }) => (
            <li key={role} className="team-card">
              <Image
                src={image}
                alt={alt}
                width={560}
                height={560}
                sizes="(min-width: 640px) 33vw, 120px"
                className="aspect-square w-30 shrink-0 object-cover sm:w-full"
              />
              <div className="p-4">
                <h3 className="text-lg leading-tight">{role}</h3>
                <p className="text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
