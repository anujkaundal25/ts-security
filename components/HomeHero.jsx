import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CirclePlay, GraduationCap, ShieldCheck } from "lucide-react";
import { PeopleIcon, SupportIcon } from "@/components/HeroIcons";
import Stats from "@/components/Stats";

const features = [
  { label: "Professional Security", icon: <PeopleIcon className="h-6 w-8" /> },
  { label: "Trained Personnel", icon: <GraduationCap size={28} fill="currentColor" /> },
  { label: "24/7 Support", icon: <SupportIcon className="h-8 w-8" /> },
];

export default function HomeHero() {
  return (
    <section className="hero">
      <HeroBackground />

      <div className="wrap relative pt-10 pb-44 md:pb-28 lg:pt-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_400px] min-[72.5rem]:grid-cols-[1fr_510px]">
          <div className="rise">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] sm:text-sm">
              <span className="h-0.5 w-12 bg-amber" />
              Trusted Security Partner
            </p>

            <h1 className="hero-title mt-6">
              <span className="block text-[clamp(2.6rem,5vw,4rem)]">YOUR SAFETY.</span>
              <span className="hero-gold block text-[clamp(3rem,5.9vw,4.8rem)]">OUR PRIORITY.</span>
            </h1>
            <div className="hero-glow mt-1 max-w-sm" />

            <p className="mt-7 max-w-xl text-lg">
              Professional Bouncers & Security Services You Can Trust.{" "}
              <br className="hidden min-[72.5rem]:block" />
              Protecting People, Properties, Businesses and Events with Excellence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 sm:gap-7">
              <Link href="/contact" className="hero-btn hero-btn-gold">
                <ShieldCheck size={22} />
                Get a Free Quote
                <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="hero-btn">
                <CirclePlay size={24} />
                Explore Our Services
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              {features.map(({ label, icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 min-[72.5rem]:not-last:border-r min-[72.5rem]:not-last:border-amber/50 min-[72.5rem]:not-last:pr-5"
                >
                  <span className="text-amber">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <Image
            src="/images/hero-guard.webp"
            alt="Security guard with arms crossed outside an event venue"
            width={636}
            height={668}
            sizes="(min-width: 1024px) 510px, 90vw"
            quality={75}
            preload
            className="mx-auto h-auto w-full max-w-[510px]"
          />
        </div>
      </div>

      {/* Sits on the bottom edge of the hero, half over the next section */}
      <div className="absolute inset-x-0 bottom-0 translate-y-1/2">
        <div className="wrap">
          <Stats />
        </div>
      </div>
    </section>
  );
}

// Decorative gold curves in the bottom corners
function HeroBackground() {
  return (
    <svg
      viewBox="0 0 1529 925"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="curve-left">
          <stop offset="0" stopColor="#c79a4a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#c79a4a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="curve-right">
          <stop offset="0" stopColor="#c79a4a" stopOpacity="0" />
          <stop offset="1" stopColor="#c79a4a" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path d="M0 660Q110 755 330 790Q130 800 0 750Z" fill="url(#curve-left)" />
      <path d="M1529 682Q1290 860 850 904Q1300 912 1529 750Z" fill="url(#curve-right)" />
    </svg>
  );
}
