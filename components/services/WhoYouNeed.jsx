import SectionTitle from "@/components/ui/SectionTitle";
import SocialIcon from "@/components/ui/SocialIcons";
import { wa } from "@/lib/data";

const chats = [
  {
    situation: "I carry cash and papers between my shops.",
    pick: "Security officer",
    reply: "Someone who travels with you, watches the road and stays until you are inside.",
  },
  {
    situation: "My calls and meetings never stop. I keep missing things.",
    pick: "Personal assistant",
    reply: "Someone who runs your calendar, takes calls and reminds you in time.",
  },
  {
    situation: "I am coming to Dehradun for three days and know nobody here.",
    pick: "Both",
    reply: "One person for your safety and one for travel, bookings and local help.",
  },
];

// Chat with example situations and the person we would suggest
export default function WhoYouNeed() {
  return (
    <section className="wrap pt-16 md:pt-24">
      <div className="grid items-center gap-10 rounded-3xl bg-[#fdf1d9] p-5 py-10 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:p-14">
        <div>
          <SectionTitle badge="Officer, Assistant or Both">Does This Sound Like You?</SectionTitle>
          <p className="mt-6 text-lg leading-relaxed text-navy/80">
            Here are a few example situations and the person we would suggest. Send us yours and we
            will reply with a suggestion.
          </p>
          <a href={wa} className="hero-btn hero-btn-gold mt-8">
            <SocialIcon name="WhatsApp" size={19} />
            Tell Us Your Situation
          </a>
        </div>

        <ul className="space-y-6">
          {chats.map(({ situation, pick, reply }) => (
            <li key={pick} className="space-y-3">
              <p className="open-card mr-6 w-fit max-w-md rounded-3xl rounded-bl-md bg-white px-6 py-4 shadow-md shadow-navy/10 sm:mr-20">
                {situation}
              </p>
              <div className="open-card ml-auto w-fit max-w-md rounded-3xl rounded-br-md bg-midnight px-6 py-4 text-white shadow-md shadow-navy/20">
                <strong className="block font-display text-xl text-amber">{pick}</strong>
                <p className="mt-1">{reply}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
