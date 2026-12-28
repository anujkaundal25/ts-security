import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuardIcon, HeadsetIcon, PeopleIcon } from "@/components/home/Icons";
import { Hexagon } from "@/components/home/Decor";

// One icon for each service id in lib/data.js
const icons = {
  "security-guards": GuardIcon,
  "personal-security": PeopleIcon,
  pso: HeadsetIcon,
};

// full: also lists the duties (Services page)
export default function ServiceCard({ service, full }) {
  const { id, title, text, duties, image, alt } = service;
  const Icon = icons[id] ?? GuardIcon;

  return (
    <article id={full ? id : undefined} className="service-card reveal scroll-mt-28">
      <div className="relative aspect-[287/164]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="service-photo rounded-t-2xl"
        />
        <PhotoFrame />
        <span className="absolute -bottom-[9%] left-[49.6%] flex aspect-square w-[23%] -translate-x-1/2 items-center justify-center text-amber">
          <Hexagon />
          <Icon className="relative h-[44%] w-[48%]" />
        </span>
      </div>

      <div className="flex grow flex-col items-center px-5 pt-6 pb-5 2xl:pt-10">
        <h3 className="whitespace-pre-line">{title.replace("& ", "&\n")}</h3>
        <p className="mt-2 mb-4 max-w-xs text-sm text-balance">{text}</p>

        {full && (
          <ul className="mb-6 list-disc pl-5 text-left marker:text-amber">
            {duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        )}

        <Link href={full ? "/contact" : `/services#${id}`} className="service-btn mt-auto">
          {full ? "Get a Quote" : "Learn More"}
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}

// Gold outline around the photo, pointed at the bottom
function PhotoFrame() {
  return (
    <svg
      viewBox="0 0 287 164"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full text-amber"
    >
      <path
        d="M1.5 14Q1.5 1.5 14 1.5H273Q285.5 1.5 285.5 14V110Q285.5 116 280 118L143.5 162.5 7 118Q1.5 116 1.5 110Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
