import Link from "next/link";
import { LocateFixed } from "lucide-react";
import { SuitIcon } from "@/components/home/Icons";
import SecurityCollage from "@/components/home/SecurityCollage";

const goals = [
  {
    title: "Vision",
    text: "To be a security partner that clients trust and recommend.",
    icon: <SuitIcon className="h-7 w-7" />,
  },
  {
    title: "Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
    icon: <LocateFixed size={30} strokeWidth={3} />,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
        <SecurityCollage className="open-image w-full" />

        <div>
          <p className="script-label flex items-center gap-3">
            <span className="h-0.5 w-12 bg-gold" />
            About Us
          </p>
          <h2 className="mt-4 mb-6 leading-tight uppercase md:text-[2.6rem]">
            Your Trusted Partner in Safety & Protection
          </h2>
          <p className="leading-relaxed text-navy/70">
            We are committed to providing professional, disciplined, reliable and well-trained
            security personnel.
          </p>

          <div className="about-goals">
            {goals.map(({ title, text, icon }) => (
              <div key={title} className="about-goal open-card">
                <span className="about-icon">{icon}</span>
                <div>
                  <h3 className="mb-2 uppercase">{title}</h3>
                  <p className="leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/about-2" className="about-btn">
            Discover More
          </Link>
        </div>
      </div>
    </section>
  );
}
