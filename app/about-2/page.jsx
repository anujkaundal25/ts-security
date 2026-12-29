import { LocateFixed, ShieldCheck } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";
import { SuitIcon } from "@/components/home/Icons";
import SecurityCollage from "@/components/home/SecurityCollage";

const description = "Who TS Security is and how we work.";

export const metadata = {
  title: "About Us",
  description,
  openGraph: { title: "About Us | TS Security", description },
};

// Add the company story here (when it began, who founded it, where it works);
// the section stays hidden while this is empty
const story = "";

const goals = [
  {
    title: "Our Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
    icon: <LocateFixed size={26} />,
  },
  {
    title: "Our Vision",
    text: "To be a security partner that clients trust and recommend.",
    icon: <SuitIcon className="h-6 w-6" />,
  },
];

const values = [
  "Integrity",
  "Discipline",
  "Professionalism",
  "Responsibility",
  "Trust",
  "Commitment",
];

const approach = [
  "Understand the site",
  "Assess the risks",
  "Plan the deployment",
  "Brief the team",
  "Supervise on the ground",
];

export default function AboutPage() {
  return (
    <>
      <Hero title="About TS Security" sub="Committed to Safety. Dedicated to Protection." />

      <section className="wrap sec grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
        <div>
          <h2 className="mb-4">Who we are</h2>
          <p className="max-w-xl text-lg leading-relaxed text-navy/80">
            TS Security provides bouncers and security services for events, businesses, residences
            and individuals.
          </p>

          <ul className="mt-8 space-y-6">
            {goals.map(({ title, text, icon }) => (
              <li key={title} className="open-card flex items-start gap-4">
                <span className="about-icon">{icon}</span>
                <div>
                  <h3 className="mb-1 text-xl">{title}</h3>
                  <p className="text-navy/80">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <SecurityCollage className="open-image w-full" />
      </section>

      {story && (
        <section className="wrap pb-16 md:pb-24">
          <h2 className="mb-4">Our story</h2>
          <p className="max-w-3xl leading-relaxed text-navy/80">{story}</p>
        </section>
      )}

      <section className="navy-section sec">
        <div className="wrap">
          <h2 className="mb-3">How we work</h2>
          <p className="mb-10">How we plan and run each assignment.</p>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((step, index) => (
              <li key={step} className="open-card border-t-2 border-amber pt-4">
                <span className="font-display text-3xl font-bold text-amber">{index + 1}</span>
                <h3 className="mt-2 text-xl leading-snug">{step}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="mb-8">Our core values</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <li key={value} className="info-card open-card flex items-center gap-3 py-5">
              <ShieldCheck size={24} className="shrink-0 text-gold" />
              <h3 className="text-xl">{value}</h3>
            </li>
          ))}
        </ul>
      </section>

      <CTA />
    </>
  );
}
