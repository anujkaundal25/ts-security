import { BadgeCheck, ClipboardCheck, Clock, Handshake, Medal, Scale } from "lucide-react";
import NavyCards from "@/components/ui/NavyCards";

const values = [
  { name: "Integrity", Icon: Scale },
  { name: "Discipline", Icon: Clock },
  { name: "Professionalism", Icon: BadgeCheck },
  { name: "Responsibility", Icon: ClipboardCheck },
  { name: "Trust", Icon: Handshake },
  { name: "Commitment", Icon: Medal },
];

export default function CoreValues() {
  return (
    <NavyCards
      badge="The Standard"
      title="Our Core Values"
      text="Six non-negotiable principles that guide every guard, supervisor, and deployment."
      items={values}
    />
  );
}
