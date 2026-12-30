import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import DayPlan from "@/components/services/DayPlan";
import OtherServices from "@/components/services/OtherServices";
import ServiceIntro from "@/components/services/ServiceIntro";
import WhoYouNeed from "@/components/services/WhoYouNeed";
import { services } from "@/lib/data";

const service = services.find(({ id }) => id === "pso");
const description =
  "Personal security officers (PSO) and personal assistants in Dehradun for escort, travel support and day-to-day help.";

export const metadata = {
  title: service.title,
  description,
  openGraph: { title: `${service.title} | TS Security`, description },
};

export default function PsoPage() {
  return (
    <>
      <Hero
        photo="stadium-arms-crossed"
        title={service.title}
        sub={service.text}
        crumb={service.title}
      />
      <ServiceIntro
        badge="Personal Protection"
        title="Someone beside you, all day long"
        text="A personal security officer keeps you safe as you move through the day. A personal assistant keeps the day itself in order. Both stay discreet and work around your routine."
        duties={service.duties}
        photo={{
          src: "/images/real/armed-guards.webp",
          alt: "Six TS Security officers standing outside a house",
          width: 1355,
          height: 1080,
        }}
        fullPhoto
      />
      <DayPlan />
      <WhoYouNeed />
      <OtherServices current={service.id} />
      <CTA light />
    </>
  );
}
