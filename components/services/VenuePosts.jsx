import Image from "next/image";
import { Crown, DoorOpen, LogOut, MicVocal, Users } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

// In the order a guest passes them during the evening
const posts = [
  { name: "Entrance", Icon: DoorOpen, text: "Checks entry, keeps the queue moving and turns trouble away." },
  { name: "Main floor", Icon: Users, text: "Watches the crowd and steps in early, before an argument grows." },
  { name: "Stage", Icon: MicVocal, text: "Keeps the front clear and protects performers and equipment." },
  { name: "VIP area", Icon: Crown, text: "Allows only listed guests and keeps their space private." },
  { name: "Exit", Icon: LogOut, text: "Keeps the way out clear and sees guests off safely at closing." },
];

// Stage lights on a rig, one for every post; they switch on one after another.
// Below the lg size the posts are a simple list and the rig is hidden.
export default function VenuePosts() {
  return (
    <section className="navy-section py-16 md:py-24">
      <Image
        src="/images/gallery-bouncer-nightclub.webp"
        alt=""
        fill
        sizes="100vw"
        className="venue-photo object-cover"
      />
      <div className="wrap relative">
        <SectionTitle badge="Where We Stand" centered dark>
          Every Corner of Your Venue Covered
        </SectionTitle>
      </div>

      <div className="relative mt-12">
        <div className="venue-rig" aria-hidden="true" />
        <ul className="wrap venue-posts">
          {posts.map(({ name, Icon, text }) => (
            <li key={name} className="open-card venue-post">
              <Lamp />
              <span className="venue-beam" aria-hidden="true" />
              <span className="venue-spot">
                <Icon strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="relative">
                <h3>{name}</h3>
                <p className="mt-2 text-balance text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Lamp() {
  return (
    <svg viewBox="0 0 60 64" className="venue-lamp" aria-hidden="true">
      <path d="M30 0V12M12 36V20Q12 12 20 12H40Q48 12 48 20V36" fill="none" stroke="#8fa3b8" strokeWidth="4" />
      <path d="M20 20H40L46 54H14Z" fill="#0b2b4d" stroke="#8fa3b8" strokeWidth="2" />
      <ellipse cx="30" cy="55" rx="17" ry="5" fill="#ffe9b8" />
    </svg>
  );
}
