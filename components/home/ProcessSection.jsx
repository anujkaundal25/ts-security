import { ArrowRight, ClipboardList, Headset, ShieldCheck } from "lucide-react";
import { Dots, Eyebrow, Hexagon } from "@/components/home/Decor";
import { PeopleIcon } from "@/components/home/Icons";

const steps = [
  { title: "Consult", text: "Understand your security requirements.", Icon: Headset },
  { title: "Plan", text: "Create a customized security solution.", Icon: ClipboardList },
  { title: "Deploy", text: "Assign trained and verified personnel.", Icon: PeopleIcon },
  { title: "Secure", text: "Ensure continuous safety and support (24/7).", Icon: ShieldCheck },
];

export default function ProcessSection() {
  return (
    <section className="process">
      <ProcessWaves />
      <Dots className="top-24 right-0 text-navy" />

      <div className="wrap relative text-center">
        <Eyebrow centered>Our Process</Eyebrow>
        <h2 className="mt-2 mb-2 text-3xl md:text-5xl">
          A Simple & <span className="gold-text">Transparent</span> Process
        </h2>
        <p className="text-navy/80">
          From consultation to ongoing security, we make it simple, clear and reliable.
        </p>

        <ol className="process-steps mt-18 grid gap-x-6 gap-y-18 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-18">
          {steps.map((step, index) => (
            <ProcessCard key={step.title} isLast={index === steps.length - 1} {...step} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProcessCard({ title, text, Icon, isLast }) {
  return (
    <li className="process-card open-card">
      <CardTop />
      <span className="process-badge">
        <Hexagon className="text-[#f8f9fb]" />
        <Icon className="relative h-11 w-11" />
      </span>

      <h3>{title}</h3>
      <p className="mx-auto mt-1 max-w-52 text-balance text-navy/80">{text}</p>

      {!isLast && (
        <ArrowRight size={32} strokeWidth={3} aria-hidden="true" className="process-arrow" />
      )}
    </li>
  );
}

// Curved gold band along the top of a card
function CardTop() {
  return (
    <svg
      viewBox="0 0 250 34"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-9 w-full"
    >
      <defs>
        <linearGradient id="card-gold">
          <stop offset="0" stopColor="#ffc95a" />
          <stop offset="0.5" stopColor="#b87a06" />
          <stop offset="1" stopColor="#ffc95a" />
        </linearGradient>
      </defs>
      <path d="M0 34V0H250V34Q125 -10 0 34Z" fill="url(#card-gold)" />
    </svg>
  );
}

// Grey and gold waves behind the cards
function ProcessWaves() {
  return (
    <svg
      viewBox="0 0 1448 170"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-32 w-full lg:h-52"
    >
      <defs>
        <linearGradient id="wave-gold">
          <stop offset="0" stopColor="#d9982a" />
          <stop offset="1" stopColor="#ffc95a" />
        </linearGradient>
      </defs>
      <path d="M0 0Q130 105 440 146Q120 130 0 60Z" fill="#e4e7ec" />
      <path d="M0 44Q110 125 330 146Q130 142 0 114Z" fill="url(#wave-gold)" />
      <path d="M1170 170Q1350 150 1448 40V170Z" fill="url(#wave-gold)" />
      <path d="M1290 170Q1400 150 1448 105V170Z" fill="#01162c" />
    </svg>
  );
}
