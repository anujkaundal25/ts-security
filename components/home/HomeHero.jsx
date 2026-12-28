import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Play } from "lucide-react";
import { PeopleIcon, SupportIcon } from "@/components/home/Icons";
import { Eyebrow } from "@/components/home/Decor";
import Stats from "@/components/home/Stats";

const features = [
  { label: "Professional Security", icon: <PeopleIcon className="h-6 w-8" /> },
  { label: "Trained Personnel", icon: <GraduationCap size={28} fill="currentColor" /> },
  { label: "24/7 Support", icon: <SupportIcon className="h-8 w-8" /> },
];

export default function HomeHero() {
  return (
    <section className="hero">
      <HeroBackground />

      <div className="wrap relative pt-10 pb-40 md:pb-24 lg:pt-3">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_430px] 2xl:grid-cols-[1fr_560px]">
          <div className="rise">
            <Eyebrow centered className="justify-start! tracking-wider">
              Trusted Security Partner
            </Eyebrow>

            <h1 className="hero-title mt-5">
              <span className="block text-[clamp(2.6rem,3.6vw,4.4rem)]">YOUR SAFETY.</span>
              <span className="hero-gold block text-[clamp(3rem,4.5vw,5.5rem)]">OUR PRIORITY.</span>
            </h1>

            <p className="mt-5 max-w-xl">
              Professional Bouncers & Security Services You Can Trust.{" "}
              <br className="hidden sm:block" />
              Protecting People, Properties, Businesses and Events with Excellence.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 sm:gap-7">
              <Link href="/contact" className="hero-btn hero-btn-gold">
                Get a Free Quote
                <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="hero-btn hero-btn-outline">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-midnight">
                  <Play size={12} fill="currentColor" />
                </span>
                Explore Our Services
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              {features.map(({ label, icon }) => (
                <li key={label} className="flex items-center gap-3">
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
            sizes="(min-width: 1536px) 560px, (min-width: 1024px) 430px, 90vw"
            quality={75}
            preload
            className="mx-auto h-auto w-full max-w-[430px] 2xl:max-w-[560px]"
          />
        </div>
      </div>

      {/* Sits on the bottom edge, half over the next section */}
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
      viewBox="0 0 1426 718"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="curve-left">
          <stop offset="0" stopColor="#f5b43c" />
          <stop offset="1" stopColor="#c98a1c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="curve-right">
          <stop offset="0" stopColor="#c98a1c" />
          <stop offset="1" stopColor="#ffc95a" />
        </linearGradient>
      </defs>
      <path
        d="M1426 400Q1300 560 1040 620L1240 660Q1380 600 1426 520Z"
        fill="#0a3158"
        opacity="0.4"
      />
      <path d="M0 400Q40 505 110 560Q35 535 0 480Z" fill="url(#curve-left)" />
      <path d="M1426 500Q1370 610 1250 660V718H1290Q1390 680 1426 620Z" fill="url(#curve-right)" />
    </svg>
  );
}
