import CoreValues from "@/components/about/CoreValues";
import HowWeWork from "@/components/about/HowWeWork";
import Leadership from "@/components/about/Leadership";
import SectionTitle from "@/components/ui/SectionTitle";
import WhoWeAre from "@/components/about/WhoWeAre";
import Hero from "@/components/Hero";
import CTA from "@/components/home/CTA";

const description = "Who TS Security is and how we work.";

export const metadata = {
  title: "About Us",
  description,
  openGraph: { title: "About Us | TS Security", description },
};

// Add the company story here (when it began, who founded it, where it works);
// the section stays hidden while this is empty
const story = "";

export default function AboutPage() {
  return (
    <>
      <Hero photo="wedding" title="About TS Security" sub="Committed to Safety. Dedicated to Protection." />
      <WhoWeAre />
      <Leadership />

      {story && (
        <section className="wrap pb-16 md:pb-24">
          <SectionTitle badge="Background">Our Story</SectionTitle>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-navy/80">{story}</p>
        </section>
      )}

      <HowWeWork />
      <CoreValues />
      <CTA light />
    </>
  );
}
