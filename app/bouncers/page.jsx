import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  Clock,
  Dumbbell,
  Gem,
  Headset,
  Hotel,
  Martini,
  Phone,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { serviceIcons } from "@/components/home/Icons";
import SectionTitle from "@/components/ui/SectionTitle";
import { services, tel } from "@/lib/data";

const description =
  "Hire bouncers in Dehradun for weddings, parties, hotels, nightclubs and large events. Trained, disciplined and available 24/7.";

export const metadata = {
  title: "Bouncers",
  description,
  openGraph: { title: "Bouncers | TS Security", description },
};

const highlights = [
  { name: "Trained & Verified Bouncers", Icon: ShieldCheck },
  { name: "Disciplined & Professional", Icon: UsersRound },
  { name: "24/7 Availability", Icon: Clock },
];

const reasons = [
  { name: "Verified & Trusted Staff", Icon: ShieldCheck },
  { name: "Physically Fit & Trained", Icon: Dumbbell },
  { name: "Crowd Control Experts", Icon: UsersRound },
  { name: "24/7 Event Support", Icon: Headset },
];

const events = [
  { name: "Weddings", Icon: Gem },
  { name: "Parties & Nightclubs", Icon: Martini },
  { name: "Hotels", Icon: Hotel },
  { name: "Large Events", Icon: CalendarDays },
];

const steps = [
  { name: "Share Your Requirements", Icon: ClipboardList },
  { name: "Get a Custom Plan & Quote", Icon: UsersRound },
  { name: "Deploy Trained Bouncers at Your Event", Icon: ShieldCheck },
];

// The card in the middle is navy
const highlighted = "personal-security";

export default function BouncersPage() {
  return (
    <>
      <BouncerHero />
      <div className="relative -mt-10 rounded-t-[2.5rem] bg-[#f6f8fa] pb-12 md:pb-16">
        <BouncerServices />
        <Reasons />
        <EventTypes />
        <div className="wrap space-y-6">
          <BookingSteps />
          <BouncerCTA />
        </div>
      </div>
    </>
  );
}

function BouncerHero() {
  return (
    <section className="bouncer-hero">
      <div className="wrap rise relative z-10">
        <div className="lg:w-[47%]">
          <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-sm">
            <Link href="/" className="font-semibold hover:text-amber">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white/75">
              Bouncers
            </span>
          </nav>
          <h1 className="text-4xl leading-tight md:text-5xl md:leading-tight lg:text-[min(3.1vw,3.7rem)] lg:leading-tight">
            Professional{" "}
            <span className="hero-gold block">Bouncers in Dehradun</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            Trained, disciplined and experienced bouncers for weddings, parties,
            hotels, nightclubs and large events.
          </p>

          <ul className="mt-7 grid gap-4 sm:grid-cols-3 lg:max-w-xl">
            {highlights.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-3 text-sm leading-snug"
              >
                <Icon
                  size={30}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-amber"
                />
                <span className="max-w-32">{name}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Buttons />
          </div>
        </div>
      </div>

      {/* The gold behind the photo shows as a slanted band */}
      <div className="bouncer-hero-photo">
        <Image
          src="/images/real/hero-bouncers-wall.webp"
          alt="Six TS Security bouncers in black uniform standing in a row"
          fill
          preload
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-bottom"
        />
      </div>
    </section>
  );
}

function Buttons({ centered }) {
  return (
    <div className={`flex flex-wrap gap-4 ${centered ? "justify-center" : ""}`}>
      <Link href="/contact" className="hero-btn hero-btn-gold">
        Get a Free Quote
        <ArrowRight size={18} />
      </Link>
      <a href={tel} className="hero-btn">
        <Phone size={17} fill="currentColor" />
        Call Now
      </a>
    </div>
  );
}

function BouncerServices() {
  return (
    <section className="wrap pt-14 md:pt-18">
      <SectionTitle badge="Our Bouncer Services" centered>
        <span className="mx-auto block max-w-2xl">
          Complete Bouncer Solutions for Every Security Need
        </span>
      </SectionTitle>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <ServiceLink
            key={service.id}
            dark={service.id === highlighted}
            {...service}
          />
        ))}
      </ul>
    </section>
  );
}

function ServiceLink({ id, title, text, image, alt, dark }) {
  const Icon = serviceIcons[id];

  return (
    <li>
      <Link
        href={`/services/${id}`}
        className={`flex h-full flex-col overflow-hidden rounded-2xl border-2 shadow-lg shadow-navy/10 transition duration-600 hover:scale-[1.03] hover:border-amber ${dark ? "border-amber bg-midnight text-white" : "border-white bg-white"}`}
      >
        <span className="relative block aspect-[16/9]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
          <span className="absolute -bottom-7 left-5 flex h-15 w-15 items-center justify-center rounded-full border-2 border-amber bg-midnight text-amber">
            <Icon className="h-7 w-7" />
          </span>
        </span>
        <span className="flex grow items-center gap-4 px-5 pt-10 pb-6">
          <span className="grow self-start">
            <strong
              className={`block font-display text-xl leading-tight xl:text-2xl ${dark ? "text-amber" : ""}`}
            >
              {title}
            </strong>
            <span
              className={`mt-2 block text-sm ${dark ? "text-white/85" : "text-navy/80"}`}
            >
              {text}
            </span>
          </span>
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-amber ${dark ? "text-amber" : "text-gold"}`}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  );
}

function Reasons() {
  return (
    <section className="wrap py-14 text-center">
      <h2 className="about-badge mb-0 bg-amber/25 font-sans leading-normal md:text-xs">
        Why Choose Our Bouncers
      </h2>
      <ul className="mt-8 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-navy/15">
        {reasons.map(({ name, Icon }) => (
          <li key={name} className="flex flex-col items-center gap-3 px-3">
            <Icon
              size={42}
              strokeWidth={1.6}
              aria-hidden="true"
              className="text-gold"
            />
            <h3 className="text-base sm:text-lg">{name}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EventTypes() {
  return (
    <section className="mb-12 bg-white py-12">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] xl:gap-16">
        <div className="bouncer-event-photo">
          <Image
            src="/images/real/stadium-team.webp"
            alt="TS Security team with arms crossed on a stadium field"
            width={1600}
            height={720}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="relative h-auto w-full rounded-2xl"
          />
        </div>
        <div>
          <SectionTitle badge="Event Expertise">
            Bouncers for All Types of Events
          </SectionTitle>
          <p className="mt-5 max-w-xl text-lg text-navy/80">
            Reliable security personnel to manage crowds, maintain discipline
            and ensure a safe and smooth event.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
            {events.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-navy/10 bg-white px-2 py-5 text-center shadow-md shadow-navy/10"
              >
                <Icon
                  size={34}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-gold"
                />
                <h3 className="text-base leading-tight">{name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function BookingSteps() {
  return (
    <section className="navy-section grid items-center gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1fr_2.2fr]">
      <div>
        <p className="about-badge bg-amber">Booking Process</p>
        <h2 className="mt-4 mb-0">Hire Bouncers in 3 Simple Steps</h2>
      </div>
      <ol className="grid gap-10 pt-5 md:grid-cols-3 md:gap-12">
        {steps.map(({ name, Icon }, index) => (
          <li
            key={name}
            className="relative flex flex-col items-center gap-3 rounded-2xl border border-white/20 bg-[#0a2d52] px-4 pt-9 pb-6 text-center"
          >
            <span className="absolute -top-5 flex h-10 w-10 items-center justify-center rounded-full bg-amber font-display text-lg font-bold text-midnight">
              {index + 1}
            </span>
            <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="max-w-44 text-base leading-snug text-balance">
              {name}
            </h3>
            {index < steps.length - 1 && (
              <ChevronRight
                size={32}
                aria-hidden="true"
                className="absolute top-1/2 -right-10 hidden -translate-y-1/2 text-amber md:block"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function BouncerCTA() {
  return (
    <section className="bouncer-cta">
      <h2 className="mb-2">Need Professional Bouncers for Your Event?</h2>
      <p className="mb-6">
        Get a reliable, trained and disciplined team for complete event
        security.
      </p>
      <Buttons centered />
    </section>
  );
}
