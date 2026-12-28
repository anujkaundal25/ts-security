import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  return (
    <section className="testimonials">
      <div className="wrap relative">
        <QuoteMark />

        <div className="text-center">
          <p className="script-label">Testimonials</p>
          <h2 className="mt-3 mb-4 uppercase">Our Clients Reviews</h2>
          <p className="text-navy/70">What our clients say about working with TS Security.</p>
        </div>

        <ul className="testimonial-list">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function TestimonialCard({ name, role, quote }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <li className="open-card flex flex-col">
      <blockquote className="testimonial-quote">&quot;{quote}&quot;</blockquote>

      <div className="flex items-center gap-4 px-7 pt-6">
        <span aria-hidden="true" className="testimonial-avatar">
          {initials}
        </span>
        <p>
          <strong className="block">{name}</strong>
          <span className="text-sm text-gold">{role}</span>
        </p>
      </div>
    </li>
  );
}

// Large quote mark in the top left corner
function QuoteMark() {
  return (
    <svg viewBox="0 0 95 70" aria-hidden="true" className="mb-6 w-16 text-gold md:absolute md:w-24">
      <path d="M0 0H36V35L0 70ZM59 0H95V35L59 70Z" fill="currentColor" />
    </svg>
  );
}
