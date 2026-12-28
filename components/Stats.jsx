"use client";
import { useEffect, useState } from "react";
import { Handshake } from "lucide-react";
import { LaurelIcon, PeopleIcon, SupportIcon } from "@/components/HeroIcons";
import { stats } from "@/lib/data";

// Same order as "stats" in lib/data.js
const icons = [
  <LaurelIcon key="years" className="h-12 w-14" />,
  <PeopleIcon key="people" className="h-10 w-14" />,
  <Handshake key="clients" size={48} strokeWidth={1.75} />,
  <SupportIcon key="support" className="h-11 w-12" />,
];

export default function Stats() {
  return (
    <ul className="stats-bar">
      {stats.map(([label, value], i) => (
        <li key={label} className="flex flex-col items-center justify-center px-3 text-center">
          <span className="flex h-12 items-center text-amber">{icons[i]}</span>
          {value !== null && (
            <strong className="text-3xl leading-tight">
              <Count value={value} />
            </strong>
          )}
          <span className="mt-1">{label}</span>
        </li>
      ))}
    </ul>
  );
}

// Counts up to a number; text such as "24/7" is shown as it is
function Count({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof value !== "number") return;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setCount(Math.round((value * step) / 40));
      if (step >= 40) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return typeof value === "number" ? count : value;
}
