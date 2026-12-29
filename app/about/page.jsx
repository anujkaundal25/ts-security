import {
  BadgeCheck,
  ClipboardCheck,
  Clock,
  Handshake,
  LocateFixed,
  Medal,
  Scale,
} from "lucide-react";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/about/HowWeWork";
import Leadership from "@/components/about/Leadership";
import CTA from "@/components/home/CTA";
import { SuitIcon } from "@/components/home/Icons";
import SecurityCollage from "@/components/home/SecurityCollage";

const description = "Who TS Security is and how we work.";

export const metadata = {
  title: "About Us",
  description,
  openGraph: { title: "About Us | TS Security", description },
};

// Add the company story here (when it began, who founded it, where it works);
// the section stays hidden while this is empty
const story = "";

const goals = [
  {
    label: "01 // PURPOSE",
    title: "Our Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
    icon: <LocateFixed size={22} />,
  },
  {
    label: "02 // DIRECTION",
    title: "Our Vision",
    text: "To be a security partner that clients trust and recommend.",
    icon: <SuitIcon className="h-5 w-5" />,
  },
];

const values = [
  { name: "Integrity", Icon: Scale },
  { name: "Discipline", Icon: Clock },
  { name: "Professionalism", Icon: BadgeCheck },
  { name: "Responsibility", Icon: ClipboardCheck },
  { name: "Trust", Icon: Handshake },
  { name: "Commitment", Icon: Medal },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About TS Security"
        sub="Committed to Safety. Dedicated to Protection."
      />

      {/* Editorial Manifesto + Collage + Bento Goals */}
      <section className="wrap sec">
        <div className="grid items-end gap-10 lg:grid-cols-12 xl:gap-14">
          <div className="lg:col-span-7">
            <span className="mb-4 inline-flex items-center gap-2 border border-navy/15 bg-navy/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Who We Are
            </span>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl">
              Disciplined protection for the moments and spaces that matter most.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/75">
              TS Security provides bouncers and security services for events,
              businesses, residences and individuals—built on preparation,
              presence, and accountability.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl border border-amber/30" />
              <SecurityCollage className="open-image w-full rounded-xl shadow-lg" />
            </div>
          </div>
        </div>

        {/* Mission & Vision Bento Strip */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 md:grid-cols-2">
          {goals.map(({ label, title, text, icon }) => (
            <div
              key={title}
              className="group relative flex flex-col justify-between bg-white p-8 transition-colors hover:bg-navy/[0.02] md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-navy/50">
                  {label}
                </span>
                <span className="about-icon flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-amber transition-transform duration-300 group-hover:scale-105">
                  {icon}
                </span>
              </div>
              <div className="mt-8">
                <h3 className="mb-2 text-2xl font-bold text-navy">{title}</h3>
                <p className="max-w-md leading-relaxed text-navy/75">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Leadership />

      {/* Optional Story — Quoted Editorial Split */}
      {story && (
        <section className="wrap pb-16 md:pb-24">
          <div className="grid gap-6 border-t border-navy/15 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Background
              </span>
              <h2 className="mt-2 text-3xl text-navy">Our story</h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-3xl text-lg leading-relaxed text-navy/80">
                {story}
              </p>
            </div>
          </div>
        </section>
      )}

      <HowWeWork />

      {/* Architectural Indexed Values Ledger */}
      <section className="wrap sec">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-navy/15 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The Standard
            </span>
            <h2 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">
              Our core values
            </h2>
          </div>
          <p className="max-w-sm text-sm text-navy/70">
            Six non-negotiable principles that guide every guard, supervisor,
            and deployment.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ name, Icon }, index) => (
            <li
              key={name}
              className="group relative flex flex-col items-center rounded-2xl border border-gold/50 px-6 py-10 text-center transition duration-600 hover:scale-105 hover:border-navy hover:bg-navy hover:text-white"
            >
              <span className="absolute top-5 left-6 font-mono text-sm font-semibold text-navy/60 transition-colors duration-600 group-hover:text-amber">
                0{index + 1}
              </span>
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-navy text-amber transition-colors duration-600 group-hover:bg-amber group-hover:text-navy">
                <Icon size={38} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight">{name}</h3>
            </li>
          ))}
        </ul>
      </section>

      <CTA />
    </>
  );
}