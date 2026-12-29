import { Building2, CalendarDays, Crosshair, House, LockKeyhole, ShieldCheck, Store, Warehouse } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import DayNight from "@/components/services/DayNight";
import OtherServices from "@/components/services/OtherServices";
import ServiceIntro from "@/components/services/ServiceIntro";
import LightWaves from "@/components/ui/LightWaves";
import NavyCards from "@/components/ui/NavyCards";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/lib/data";

const service = services.find(({ id }) => id === "security-guards");
const description =
  "Uniformed security guards and gunmen in Dehradun for gate duty, patrolling and visitor records, day and night.";

export const metadata = {
  title: service.title,
  description,
  openGraph: { title: `${service.title} | TS Security`, description },
};

const types = [
  {
    title: "Security guard",
    Icon: ShieldCheck,
    text: "Unarmed and in uniform. The right choice for most gates, offices, shops and housing societies.",
    fit: "Best for everyday entry control and patrolling",
  },
  {
    title: "Gunman",
    Icon: Crosshair,
    text: "An armed guard for places and people that face a higher risk and need a stronger presence.",
    fit: "Best for cash, valuables and high-risk sites",
  },
];

const places = [
  { name: "Offices & Businesses", Icon: Building2 },
  { name: "Residential Properties", Icon: House },
  { name: "Shops & Showrooms", Icon: Store },
  { name: "Warehouses & Sites", Icon: Warehouse },
  { name: "Events & Concerts", Icon: CalendarDays },
  { name: "Private Functions", Icon: LockKeyhole },
];

export default function SecurityGuardsPage() {
  return (
    <>
      <Hero title={service.title} sub={service.text} crumb={service.title} />
      <ServiceIntro
        badge="Guards & Gunmen"
        title="A steady presence at your gate"
        text="A good guard is the first person your visitors meet and the last one to leave the post. We place guards who are alert, polite and clear about their duty."
        duties={service.duties}
        photo={service.photo}
      />
      <DayNight />
      <GuardTypes />
      <NavyCards
        badge="Where We Work"
        title="Places We Guard"
        text="From a single gate to a large site, we plan the posts around the way your place works."
        items={places}
      />
      <OtherServices current={service.id} />
      <CTA light />
    </>
  );
}

function GuardTypes() {
  return (
    <section className="work">
      <LightWaves />
      <div className="wrap relative">
        <SectionTitle badge="Which One Do You Need" centered>
          Guard or Gunman?
        </SectionTitle>
        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {types.map(({ title, Icon, text, fit }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-2xl border border-navy/10 bg-white p-8 text-center shadow-lg shadow-navy/10 transition duration-600 hover:scale-105"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-midnight text-amber">
                <Icon size={38} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl">{title}</h3>
              <p className="mt-3 mb-6 text-navy/80">{text}</p>
              <p className="mt-auto rounded-xl bg-amber/20 px-4 py-2 font-semibold">{fit}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-navy/80">
          Not sure? Tell us about your site and we will suggest the right mix.
        </p>
      </div>
    </section>
  );
}
