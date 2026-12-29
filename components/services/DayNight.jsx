import { MoonStar, Sun } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const shifts = [
  {
    title: "Day duty",
    Icon: Sun,
    text: "People are coming and going, so the work is about control at the gate.",
    tasks: [
      "Check visitors and note them in the register",
      "Manage vehicles and deliveries at the gate",
      "Guide guests and staff politely",
      "Keep watch over entrances and common areas",
    ],
  },
  {
    title: "Night duty",
    Icon: MoonStar,
    text: "The place is quiet, so the work is about watching, walking and checking.",
    tasks: [
      "Patrol the building and the boundary",
      "Check doors, gates and lights are secure",
      "Question anyone who should not be there",
      "Report anything unusual straight away",
    ],
  },
];

// One panel split by a slanted edge: day on the left, night on the right (styles in globals.css)
export default function DayNight() {
  return (
    <section className="wrap pb-16 md:pb-24">
      <SectionTitle badge="Round the Clock" centered>
        One Post, Two Shifts
      </SectionTitle>
      <div className="day-night">
        {shifts.map(({ title, Icon, text, tasks }) => (
          <div key={title} className="shift">
            <Icon size={64} strokeWidth={1.5} aria-hidden="true" className="shift-icon" />
            <h3 className="mt-5 text-3xl">{title}</h3>
            <p className="mt-2 max-w-md opacity-85">{text}</p>
            <ul className="mt-6 space-y-3">
              {tasks.map((task) => (
                <li key={task} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-5 shrink-0 rounded-full bg-amber" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
