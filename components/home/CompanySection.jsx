import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";
import { Eyebrow, ShieldOutline } from "@/components/home/Decor";

const points = [
  "Experienced & verified personnel",
  "Flexible and customized security plans",
  "Commitment to safety, discipline and professionalism",
];

export default function CompanySection() {
  return (
    <section className="company">
      <ShieldOutline className="top-9 right-[3%] w-26" />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[470px_1fr] lg:gap-16">
        <div className="relative">
          <Image
            src="/images/company-guards.webp"
            alt="Security guards on duty outside a lit building"
            width={804}
            height={492}
            sizes="(min-width: 1024px) 470px, 100vw"
            className="w-full rounded-2xl"
          />
          <span className="company-corner" />
          <div className="company-badge">
            <ShieldCheck size={42} className="shrink-0 fill-amber text-navy" />
            <p className="text-sm leading-tight">
              <strong className="block text-2xl">10+</strong>
              Years of Trusted Service
            </p>
          </div>
        </div>

        <div>
          <Eyebrow>About Us</Eyebrow>
          <h2 className="mt-3 mb-3 text-3xl leading-tight md:text-4xl">
            A Trusted Security Company
            <span className="about-gold">with a Proven Track Record</span>
          </h2>
          <p className="max-w-lg text-navy/85">
            TS Security is a professional security service provider, delivering reliable and
            customized security solutions for events, businesses, residential properties and
            individuals.
          </p>

          <ul className="mt-4 space-y-1.5">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CircleCheck size={20} className="shrink-0 fill-[#dd9a22] text-white" />
                {point}
              </li>
            ))}
          </ul>

          <Link href="/about" className="about-btn">
            Read More
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
