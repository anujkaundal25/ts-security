import Image from "next/image";
import { Building2, CalendarDays, Crown, House, LockKeyhole, Martini } from "lucide-react";
import { CornerCurve } from "@/components/home/Decor";
import { industries } from "@/lib/data";

// Same order as "industries" in lib/data.js
const icons = [CalendarDays, Martini, Building2, House, Crown, LockKeyhole];

export default function IndustriesSection() {
  return (
    <section className="navy-section py-10">
      <Image
        src="/images/cta-guard.webp"
        alt=""
        width={330}
        height={230}
        className="industries-photo"
      />
      <CornerCurve className="right-0 h-14 w-40 lg:h-20 lg:w-60" />

      <div className="wrap relative">
        <div className="mb-6 text-center">
          <h2 className="mb-1 text-2xl text-amber uppercase md:text-3xl">Industries We Protect</h2>
          <p>Security solutions tailored for a wide range of sectors.</p>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {industries.map((industry, index) => {
            const Icon = icons[index];

            return (
              <li key={industry} className="industry-card open-card">
                <Icon size={44} className="text-amber" />
                <h3 className="max-w-32 text-base text-balance">{industry}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
