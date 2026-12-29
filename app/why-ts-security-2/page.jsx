import Hero from "@/components/Hero";
import {
  BadgeCheck,
  ClipboardList,
  Headset,
  Medal,
  ShieldCheck,
  Star,
  Ticket,
  UsersRound,
} from "lucide-react";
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
    Icon: BadgeCheck,
    text: "Staff are briefed on conduct, access control and emergency response.",
  },
  {
    title: "Experienced Security Team",
    Icon: UsersRound,
    text: "We match personnel to the demands of each assignment.",
  },
  {
    title: "Strict Discipline & Professional Conduct",
    Icon: Medal,
    text: "Punctuality, proper uniform and courteous behaviour are expected on every shift.",
  },
  {
    title: "Customized Security Planning",
    Icon: ClipboardList,
    text: "Numbers and roles are set by your venue, crowd and risks.",
  },
  {
    title: "Event & Crowd Management",
    Icon: Ticket,
    text: "Entry, queues and exits are planned before guests arrive.",
  },
  {
    title: "Reliable Security Support",
    Icon: Headset,
    text: "Reach our team around the clock for security needs.",
  },
  {
    title: "Client Satisfaction",
    Icon: Star,
    text: "We agree expectations up front and act on your feedback.",
  },
  {
    title: "Commitment to Safety",
    Icon: ShieldCheck,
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
      <Reasons />
      <ComparisonTable />
      <CTA />
    </>
  );
}

function Reasons() {
  return (
    <section className="wrap sec">
      <h2 className="mb-3">What you can expect from us</h2>
      <p className="mb-10 max-w-2xl text-navy/80">
        How we choose, brief and support the people who protect you.
      </p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ title, text, Icon }) => (
          <li key={title} className="info-card open-card">
            <span className="info-icon">
              <Icon size={24} />
            </span>
            <h3 className="mb-2 text-xl leading-snug">{title}</h3>
            <p className="text-navy/80">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ComparisonTable() {
  return (
    <section className="sec bg-[#f8f9fb]">
      <div className="wrap">
        <h2>What professional security adds</h2>
        <div className="overflow-x-auto rounded-xl border border-navy/15 bg-white">
          <table className="w-full text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-3 py-4 sm:px-5">Situation</th>
                <th className="px-3 py-4 sm:px-5">Without a plan</th>
                <th className="px-3 py-4 sm:px-5">With professional security</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ situation, without, withSecurity }) => (
                <tr key={situation} className="border-t border-navy/15">
                  <th scope="row" className="px-3 py-4 font-semibold sm:px-5">
                    {situation}
                  </th>
                  <td className="px-3 py-4 text-navy/80 sm:px-5">{without}</td>
                  <td className="px-3 py-4 sm:px-5">{withSecurity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
