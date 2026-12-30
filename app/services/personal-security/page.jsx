import { Ear, Eye, HeartHandshake, Shirt } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import OtherServices from "@/components/services/OtherServices";
import ServiceIntro from "@/components/services/ServiceIntro";
import VenuePosts from "@/components/services/VenuePosts";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/lib/data";

const service = services.find(({ id }) => id === "personal-security");
const description =
  "Bouncers and personal security in Dehradun for events, nightclubs and private functions: entry checks, close escort and calm crowd control.";

export const metadata = {
  title: service.title,
  description,
  openGraph: { title: `${service.title} | TS Security`, description },
};

const manners = [
  { title: "They look", Icon: Eye, text: "Trouble shows early. Our team watches faces and movement, not phones." },
  { title: "They listen", Icon: Ear, text: "A guest who feels heard calms down faster than one who is pushed." },
  { title: "They talk first", Icon: HeartHandshake, text: "Most situations end with a quiet word, away from the crowd." },
  { title: "They fit in", Icon: Shirt, text: "Smart dress and good manners, so your event still feels like yours." },
];

export default function PersonalSecurityPage() {
  return (
    <>
      <Hero title={service.title} sub={service.text} crumb={service.title} />
      <ServiceIntro
        badge="Bouncers & Escorts"
        title="Firm at the door, friendly to your guests"
        text="People should enjoy your event and barely notice the security. Our bouncers control entry, stay close when needed and settle problems without spoiling the evening."
        duties={service.duties}
        photo={{
          src: "/images/why-team.webp",
          alt: "Security team in black suits and sunglasses standing in formation",
        }}
        photoFirst
      />
      <VenuePosts />
      <Manners />
      <div className="border-t border-navy/10">
        <OtherServices current={service.id} />
      </div>
      <CTA light />
    </>
  );
}

function Manners() {
  return (
    <section className="wrap sec">
      <SectionTitle badge="How They Work" centered>
        Strength Is the Last Step
      </SectionTitle>
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {manners.map(({ title, Icon, text }) => (
          <li
            key={title}
            className="rounded-2xl border border-navy/10 bg-white px-5 py-8 text-center shadow-lg shadow-navy/10 transition duration-600 hover:scale-105"
          >
            <span className="mx-auto flex h-18 w-18 items-center justify-center rounded-full bg-midnight text-amber">
              <Icon size={34} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy/80">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
