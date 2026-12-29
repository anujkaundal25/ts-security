import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceIcons } from "@/components/home/Icons";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/lib/data";

// Links to the other service pages; current is the id of the page being shown
export default function OtherServices({ current }) {
  return (
    <section className="wrap sec">
      <SectionTitle badge="More Services" centered>
        We Can Also Help With
      </SectionTitle>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {services
          .filter(({ id }) => id !== current)
          .map(({ id, title, text }) => {
            const Icon = serviceIcons[id];
            return (
              <li key={id}>
                <Link
                  href={`/services/${id}`}
                  className="flex h-full items-center gap-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-md shadow-navy/5 transition duration-600 hover:scale-105 hover:border-amber sm:gap-6 sm:p-8"
                >
                  <span className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl bg-midnight text-amber">
                    <Icon className="h-9 w-9" />
                  </span>
                  <span className="grow">
                    <strong className="block font-display text-xl leading-tight">{title}</strong>
                    <span className="mt-2 block text-navy/80">{text}</span>
                  </span>
                  <ArrowRight size={24} aria-hidden="true" className="shrink-0 text-gold" />
                </Link>
              </li>
            );
          })}
      </ul>
    </section>
  );
}
