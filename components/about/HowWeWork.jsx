import { ArrowRight, CalendarCheck, ClipboardCheck, ShieldCheck, TriangleAlert, Users } from "lucide-react";
import SectionTitle from "@/components/about/SectionTitle";

const steps = [
  {
    title: "Understand the site",
    text: "Mapping entry points, perimeter boundaries, and client priorities.",
    Icon: ClipboardCheck,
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
    Icon: ShieldCheck,
  },
];

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="work">
      <WorkWaves />

      <div className="wrap relative">
        <SectionTitle badge="Our Process" centered>
          How We Work
        </SectionTitle>
        <p className="mx-auto mt-5 max-w-xl text-center text-balance text-navy/80">
          Every assignment follows a structured five-step protocol so nothing is left to guesswork
          on the ground.
        </p>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 xl:gap-7">
          {steps.map(({ title, text, Icon }, index) => (
            <li
              key={title}
              className="relative rounded-2xl bg-white px-4 py-8 text-center shadow-lg shadow-navy/10 sm:last:col-span-2 lg:last:col-span-1"
            >
              <span className="mx-auto flex h-18 w-18 items-center justify-center rounded-full bg-midnight text-amber">
                <Icon size={34} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mx-auto mt-5 max-w-44 text-xl leading-tight text-balance">{title}</h3>
              <p className="mx-auto mt-3 max-w-64 text-sm leading-relaxed text-navy/80">{text}</p>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-2.5 z-10 hidden h-9 w-9 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#d9982a] shadow-md shadow-navy/15 lg:flex xl:-right-3.5"
                >
                  <ArrowRight size={20} strokeWidth={2.5} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Soft grey waves behind the cards
function WorkWaves() {
  return (
    <svg
      viewBox="0 0 1440 700"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <path d="M0 180Q160 60 520 90Q260 130 0 330Z" fill="#e6eaf0" />
      <path d="M1440 60Q1300 190 980 220Q1260 240 1440 170Z" fill="#e6eaf0" />
      <path d="M1440 480Q1240 640 860 700H1440Z" fill="#e3e7ee" />
    </svg>
  );
}
