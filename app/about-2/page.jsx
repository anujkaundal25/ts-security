import Hero from "@/components/Hero";
import InfoSections from "@/components/InfoSections";
import CTA from "@/components/home/CTA";
import SecurityCollage from "@/components/home/SecurityCollage";

const description = "Who TS Security is and how we work.";

export const metadata = {
  title: "About Us",
  description,
  openGraph: { title: "About Us | TS Security", description },
};

const sections = [
  {
    title: "Company Introduction",
    text: "TS Security provides bouncers and security services for events, businesses, residences and individuals.",
  },
  {
    title: "Our Story",
    text: "[Add your company story: when it began, who founded it and where it works.]",
  },
  {
    title: "Our Mission",
    text: "To protect people and property with disciplined, well-briefed personnel.",
  },
  { title: "Our Vision", text: "To be a security partner that clients trust and recommend." },
  {
    title: "Our Core Values",
    text: "Integrity, Discipline, Professionalism, Responsibility, Trust and Commitment.",
  },
  {
    title: "Our Security Approach",
    text: "We understand the site, assess the risks, plan the deployment, brief the team and supervise on the ground.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero title="About TS Security" sub="Committed to Safety. Dedicated to Protection." />
      <InfoSections items={sections} />
      <SecurityCollage className="wrap open-image my-12" />
      <CTA />
    </>
  );
}
