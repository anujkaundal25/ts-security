import Hero from "@/components/Hero";
import InfoSections from "@/components/InfoSections";
import CTA from "@/components/home/CTA";

const description = "Reasons to choose TS Security.";

export const metadata = {
  title: "Why TS Security",
  description,
  openGraph: { title: "Why TS Security | TS Security", description },
};

const reasons = [
  {
    title: "Professionally Trained Personnel",
    text: "Staff are briefed on conduct, access control and emergency response.",
  },
  {
    title: "Experienced Security Team",
    text: "We match personnel to the demands of each assignment.",
  },
  {
    title: "Strict Discipline & Professional Conduct",
    text: "Punctuality, proper uniform and courteous behaviour are expected on every shift.",
  },
  {
    title: "Customized Security Planning",
    text: "Numbers and roles are set by your venue, crowd and risks.",
  },
  {
    title: "Event & Crowd Management",
    text: "Entry, queues and exits are planned before guests arrive.",
  },
  {
    title: "Reliable Security Support",
    text: "Reach our team around the clock for security needs.",
  },
  {
    title: "Client Satisfaction",
    text: "We agree expectations up front and act on your feedback.",
  },
  {
    title: "Commitment to Safety",
    text: "The safety of your guests, staff and property comes first.",
  },
];

const comparison = [
  { situation: "Entry", without: "Open or ad hoc", withSecurity: "Checked and controlled" },
  { situation: "Crowds", without: "Reactive", withSecurity: "Planned flow" },
  { situation: "Incidents", without: "Unclear who acts", withSecurity: "Assigned responders" },
];

export default function WhyPage() {
  return (
    <>
      <Hero
        title="Why Choose TS Security?"
        sub="Professional People. Reliable Protection. Complete Peace of Mind."
      />
      <InfoSections items={reasons} />
      <ComparisonTable />
      <CTA />
    </>
  );
}

function ComparisonTable() {
  return (
    <section className="sec">
      <div className="wrap">
        <h2>What professional security adds</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th className="p-3">Situation</th>
                <th className="p-3">Without a plan</th>
                <th className="p-3">With professional security</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ situation, without, withSecurity }) => (
                <tr key={situation} className="border-b border-gold">
                  <td className="p-3">{situation}</td>
                  <td className="p-3">{without}</td>
                  <td className="p-3">{withSecurity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
