"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Eyebrow } from "@/components/home/Decor";
import { faqs } from "@/lib/data";

export default function FaqSection() {
  // Only one answer is open at a time; -1 means all are closed
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq">
      <div className="wrap">
        <div className="mb-10 text-center">
          <Eyebrow centered>FAQ</Eyebrow>
          <h2 className="mt-3 mb-3">Frequently Asked Questions</h2>
          <p className="text-navy/80">Quick answers about our security services.</p>
        </div>

        <div className="grid items-start gap-3 lg:grid-cols-2 lg:gap-x-6">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              id={`faq-${index}`}
              isOpen={index === openIndex}
              onToggle={() => setOpenIndex(index === openIndex ? -1 : index)}
              {...faq}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ id, question, answer, isOpen, onToggle }) {
  return (
    <div className="faq-item open-card">
      <h3 className="font-sans">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={onToggle}
          className="faq-question"
        >
          {question}
          <ChevronDown
            size={22}
            className={`shrink-0 text-gold transition duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </h3>

      {/* The row grows from 0 to the height of the answer */}
      <div
        id={id}
        inert={!isOpen}
        className={`faq-answer ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-navy/75">{answer}</p>
        </div>
      </div>
    </div>
  );
}
