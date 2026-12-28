import { Handshake } from "lucide-react";
import { LaurelIcon, PeopleIcon, SupportIcon } from "@/components/home/Icons";
import { stats } from "@/lib/data";

// Same order as "stats" in lib/data.js
const icons = [
  <LaurelIcon key="years" className="h-11 w-13" />,
  <PeopleIcon key="people" className="h-9 w-13" />,
  <Handshake key="clients" size={46} strokeWidth={1.75} />,
  <SupportIcon key="support" className="h-11 w-12" />,
];

export default function Stats() {
  return (
    <ul className="stats-bar open-card">
      {stats.map(({ label, value }, index) => (
        <li key={label} className="flex flex-col items-center justify-center px-3 text-center">
          <span className="flex h-11 items-center text-amber">{icons[index]}</span>
          {value && <strong className="mt-1 text-2xl leading-tight">{value}</strong>}
          <span className="text-sm">{label}</span>
        </li>
      ))}
    </ul>
  );
}
