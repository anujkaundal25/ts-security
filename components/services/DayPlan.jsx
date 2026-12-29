import { BriefcaseBusiness, ShieldCheck } from "lucide-react";
import LightWaves from "@/components/ui/LightWaves";
import SectionTitle from "@/components/ui/SectionTitle";

const day = [
  {
    time: "8:00 am",
    place: "Leaving home",
    officer: "Checks the car, the route and the street before you step out.",
    assistant: "Confirms the day's appointments and packs what you need.",
  },
  {
    time: "11:00 am",
    place: "Meeting",
    officer: "Walks you in, stays close by and watches who comes near.",
    assistant: "Handles calls, papers and timing while you focus.",
  },
  {
    time: "4:00 pm",
    place: "On the road",
    officer: "Plans a safe route and a second one in case of delay.",
    assistant: "Arranges travel, bookings and the next stop.",
  },
  {
    time: "8:00 pm",
    place: "Evening event",
    officer: "Escorts you through the crowd and keeps the exit ready.",
    assistant: "Looks after guests, gifts and last-minute changes.",
  },
];

// Example day: the officer's work on the left of the gold line, the assistant's on the right
export default function DayPlan() {
  return (
    <section className="work">
      <LightWaves />
      <div className="wrap relative">
        <SectionTitle badge="An Example Day" centered>
          Two Roles, One Smooth Day
        </SectionTitle>
        <p className="mx-auto mt-5 max-w-xl text-center text-balance text-navy/80">
          Take a personal security officer, a personal assistant, or both. Here is how they work
          side by side.
        </p>

        <div aria-hidden="true" className="mt-12 hidden grid-cols-[1fr_12rem_1fr] lg:grid">
          <RoleName Icon={ShieldCheck} name="Security officer" className="justify-self-end" />
          <span />
          <RoleName Icon={BriefcaseBusiness} name="Personal assistant" />
        </div>

        <ol className="day-plan">
          {day.map(({ time, place, officer, assistant }) => (
            <li key={time} className="grid gap-3 lg:grid-cols-[1fr_12rem_1fr] lg:items-center lg:gap-0">
              <div className="relative rounded-2xl bg-midnight px-4 py-3 text-center text-white lg:order-2 lg:mx-4">
                <strong className="block font-display text-xl text-amber">{time}</strong>
                <span className="text-sm">{place}</span>
              </div>
              <RoleCard Icon={ShieldCheck} name="Security officer" text={officer} className="lg:order-1" />
              <RoleCard Icon={BriefcaseBusiness} name="Personal assistant" text={assistant} className="lg:order-3" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RoleName({ Icon, name, className = "" }) {
  return (
    <p className={`flex items-center gap-3 font-display text-2xl font-bold ${className}`}>
      <Icon size={28} className="text-gold" />
      {name}
    </p>
  );
}

// The role is shown on every card on small screens and only read aloud on large ones
function RoleCard({ Icon, name, text, className }) {
  return (
    <div
      className={`rounded-2xl border border-navy/10 bg-white p-5 shadow-md shadow-navy/5 transition duration-600 hover:scale-105 sm:p-6 ${className}`}
    >
      <p className="mb-1 flex items-center gap-2 font-semibold lg:sr-only">
        <Icon size={18} aria-hidden="true" className="text-gold" />
        {name}
      </p>
      <p className="leading-relaxed text-navy/80">{text}</p>
    </div>
  );
}
