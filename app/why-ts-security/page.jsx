import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Binoculars,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Clock,
  Handshake,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/ui/SectionTitle";
import SlantedPhoto from "@/components/ui/SlantedPhoto";
import { site, tel } from "@/lib/data";

const description =
  "Why clients choose TS Security: briefed guards, planned deployments and one team for events, businesses and homes in Dehradun.";

export const metadata = {
  title: "Why TS Security",
  description,
  openGraph: { title: "Why TS Security | TS Security", description },
};

const coverage = [
  { name: "Guards for day and night duty", Icon: ShieldCheck },
  { name: "Bouncers for events and venues", Icon: CalendarCheck },
  { name: "Personal security officers", Icon: UserRoundCheck },
  { name: "Offices and residential sites", Icon: Building2 },
];

const reasons = [
  { name: "Briefed before every shift", Icon: ClipboardCheck },
  { name: "The right number of guards", Icon: UsersRound },
  { name: "Calm under pressure", Icon: Handshake },
  { name: "Smart, punctual and polite", Icon: UserRoundCheck },
  { name: "Supervised on the ground", Icon: Binoculars },
  { name: "Easy to reach", Icon: Zap },
];

export default function WhyPage() {
  return (
    <>
      <Hero
        photo="why-ts-security"
        title="Why TS Security?"
        sub="People you can count on, and a clear plan for every place we protect."
        crumb="Why TS Security"
      />
      <Intro />
      <Coverage />
      <Reasons />
      <VisitOffice />
    </>
  );
}

function Intro() {
  return (
    <section className="wrap grid items-center gap-12 pt-16 md:pt-24 lg:grid-cols-2 xl:gap-20">
      <div>
        <SectionTitle badge="Why Choose Us">Protection planned around you</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">
          No two sites are the same. We start by listening, learn how your place works, and then put
          the right people in the right positions.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="hero-btn hero-btn-gold">
            Get a Free Quote
            <ArrowRight size={18} />
          </Link>
          <a href={tel} className="hero-btn">
            <Phone size={17} fill="currentColor" />
            Call Now
          </a>
        </div>
      </div>
      <SlantedPhoto
        id="why-team"
        src="/images/real/wide-women.webp"
        alt="Women of the TS Security team in black uniform"
      />
    </section>
  );
}

function Coverage() {
  return (
    <section className="wrap sec grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
      <div className="order-last lg:order-first">
        <SlantedPhoto
          id="why-event"
          src="/images/real/wide-stadium.webp"
          alt="TS Security team with arms crossed on a stadium field"
        />
      </div>
      <div>
        <SectionTitle badge="What We Cover">One team for every kind of duty</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/80">
          From a single guard at your gate to a full team at a concert, you deal with one company
          from the first call to the last shift.
        </p>
        <ul className="mt-6 space-y-3">
          {coverage.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex items-center gap-4 rounded-xl border border-navy/10 bg-white p-3 font-semibold shadow-md shadow-navy/5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-gold">
                <Icon size={22} aria-hidden="true" />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section className="navy-section border-t-2 border-white bg-clip-padding!">
      <Image
        src="/images/real/tall-hotel.webp"
        alt=""
        width={860}
        height={1004}
        unoptimized
        className="values-guard"
      />
      {/* White shape that gives the section its curved top */}
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -top-0.5 h-8 w-full md:h-16"
      >
        <path d="M0 0H1440V70Q720 -50 0 40Z" fill="#fff" />
      </svg>

      <div className="wrap relative pt-20 pb-16 md:pt-28 md:pb-20">
        <SectionTitle badge="The Difference" centered dark>
          What makes TS Security different
        </SectionTitle>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:ml-auto lg:w-3/4 lg:gap-6">
          {reasons.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/30 bg-midnight/95 px-3 py-8 text-center transition duration-600 hover:scale-105 hover:border-amber"
            >
              <Icon size={48} strokeWidth={1.75} aria-hidden="true" className="text-amber" />
              <h3 className="max-w-44 text-base leading-snug text-balance sm:text-xl">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function VisitOffice() {
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;

  return (
    <section className="wrap py-16 md:py-20">
      <div className="flex flex-col gap-8 rounded-3xl border border-amber bg-white p-6 shadow-lg shadow-navy/10 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber text-midnight">
            <MapPin size={46} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="sm:border-l-2 sm:border-amber sm:pl-7">
            <h2 className="text-3xl md:text-4xl">Visit our office</h2>
            <p className="mt-2 max-w-lg text-navy/80">{site.address}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber/25 px-4 py-1 text-sm font-semibold">
              <Clock size={15} aria-hidden="true" className="text-gold" />
              24/7 security support
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-4 sm:flex-row lg:w-60 lg:flex-col">
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn hero-btn-gold justify-center"
          >
            Get Directions
            <Navigation size={18} />
          </a>
          <a href={tel} className="hero-btn justify-center">
            <Phone size={17} fill="currentColor" />
            Call Our Office
          </a>
        </div>
      </div>
    </section>
  );
}
