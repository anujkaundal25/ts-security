import { BriefcaseBusiness, Clapperboard, Crown, HeartPulse, Landmark, Plane } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import DayPlan from "@/components/services/DayPlan";
import OtherServices from "@/components/services/OtherServices";
import ServiceIntro from "@/components/services/ServiceIntro";
import NavyCards from "@/components/ui/NavyCards";
import { services } from "@/lib/data";

const service = services.find(({ id }) => id === "pso");
const description =
  "Personal security officers (PSO) and personal assistants in Dehradun for escort, travel support and day-to-day help.";

export const metadata = {
  title: service.title,
  description,
  openGraph: { title: `${service.title} | TS Security`, description },
};

const clients = [
  { name: "Business Owners", Icon: BriefcaseBusiness },
  { name: "VIPs & Guests", Icon: Crown },
  { name: "Public Figures", Icon: Landmark },
  { name: "Artists & Performers", Icon: Clapperboard },
  { name: "Frequent Travellers", Icon: Plane },
  { name: "Families & Seniors", Icon: HeartPulse },
];

export default function PsoPage() {
  return (
    <>
      <Hero title={service.title} sub={service.text} crumb={service.title} />
      <ServiceIntro
        badge="Personal Protection"
        title="Someone beside you, all day long"
        text="A personal security officer keeps you safe as you move through the day. A personal assistant keeps the day itself in order. Both stay discreet and work around your routine."
        duties={service.duties}
        photo={service.photo}
      />
      <DayPlan />
      <NavyCards
        badge="Who It Is For"
        title="People We Look After"
        text="Anyone who needs protection, a helping hand, or both, for a day or for longer."
        items={clients}
      />
      <OtherServices current={service.id} />
      <CTA light />
    </>
  );
}
