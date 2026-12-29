import Image from "next/image";
import { Binoculars, CalendarCheck, Target, TriangleAlert, Users } from "lucide-react";

const steps = [
  {
    title: "Understand the site",
    text: "Mapping entry points, perimeter boundaries, and client priorities.",
    Icon: Target,
  },
  {
    title: "Assess the risks",
    text: "Identifying vulnerabilities, crowd flow bottlenecks, and potential threats.",
    Icon: TriangleAlert,
  },
  {
    title: "Plan the deployment",
    text: "Assigning the right personnel, shift rotations, and positioning.",
    Icon: CalendarCheck,
  },
  {
    title: "Brief the team",
    text: "Aligning every guard on protocols, communication lines, and escalation.",
    Icon: Users,
  },
  {
    title: "Supervise on the ground",
    text: "Active oversight to keep standards sharp from start to finish.",
    Icon: Binoculars,
  },
];

export default function HowWeWork() {
  return (
    <section className="work">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h2 className="mb-4">How We Work</h2>
          <p className="max-w-md text-lg leading-relaxed text-white/85">
            Every assignment follows a structured five-step protocol so nothing is left to guesswork
            on the ground.
          </p>
          <Image
            src="/images/work-guard.webp"
            alt="Security guard speaking into a radio while his team watches an event"
            width={632}
            height={550}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="work-photo"
          />
        </div>

        <ol className="self-center divide-y divide-white/15">
          {steps.map(({ title, text, Icon }, index) => (
            <li key={title} className="flex items-start gap-5 py-6">
              <Icon size={34} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-amber" />
              <div>
                <h3 className="text-xl leading-tight sm:text-2xl">
                  {index + 1}. {title}
                </h3>
                <p className="mt-1.5 text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
