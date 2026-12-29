"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import LightWaves from "@/components/ui/LightWaves";
import SectionTitle from "@/components/ui/SectionTitle";

const questions = [
  {
    question: "Who is in charge on the day?",
    why: "When nobody is named, small problems wait and grow.",
    answer:
      "A supervisor stays in touch with the team on duty, so you always know who to speak to.",
  },
  {
    question: "How do you decide the number of guards?",
    why: "Too few leaves gaps. Too many wastes your money.",
    answer:
      "We look at your venue, the expected crowd and the risks first. Then we suggest a team and explain why.",
  },
  {
    question: "Will the guards know my site?",
    why: "A guard who is still finding the gate cannot protect it.",
    answer:
      "Yes. Each guard is told the entry points, the rules of the site and who to report to before duty begins.",
  },
  {
    question: "What if someone starts an argument?",
    why: "The wrong reaction can turn a small argument into a big one.",
    answer:
      "Our people talk first and move the matter away from the crowd. They act firmly only when talking is not enough.",
  },
  {
    question: "Can I reach you at night?",
    why: "Trouble does not keep office hours.",
    answer: "Yes. Call or send a WhatsApp message, day or night, and our team will help you.",
  },
];

// Questions on the left, the answer to the chosen one on the right (below the question on phones)
export default function HiringQuestions() {
  const [active, setActive] = useState(0);

  return (
    <section className="work">
      <LightWaves />
      <div className="wrap relative">
        <SectionTitle badge="Before You Hire" centered>
          Five Questions to Ask Any Security Company
        </SectionTitle>
        <p className="mx-auto mt-5 max-w-xl text-center text-balance text-navy/80">
          Ask them to everyone you speak to, including us. Here is what we say.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-0">
          <ul className="space-y-3 lg:py-6">
            {questions.map((item, index) => {
              const isActive = active === index;
              return (
                <li key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActive(index)}
                    className={`flex w-full items-center justify-between gap-4 border border-l-4 p-5 text-left font-display text-lg font-bold transition duration-600 lg:rounded-l-2xl lg:border-r-0 ${isActive ? "rounded-t-2xl border-midnight border-l-amber bg-midnight text-white" : "rounded-2xl border-navy/10 bg-white hover:border-l-amber lg:mr-6 lg:rounded-r-2xl lg:border-r"}`}
                  >
                    {item.question}
                    <ChevronRight aria-hidden="true" className="hidden shrink-0 text-amber lg:block" />
                    <ChevronDown
                      aria-hidden="true"
                      className={`shrink-0 text-amber transition duration-600 lg:hidden ${isActive ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isActive && (
                    <div className="rounded-b-2xl bg-midnight p-5 pt-0 text-white lg:hidden">
                      <Answer {...item} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="relative hidden overflow-hidden rounded-3xl bg-midnight p-14 text-white lg:flex lg:flex-col lg:justify-center">
            <span
              aria-hidden="true"
              className="absolute -right-4 -bottom-20 font-display text-[22rem] leading-none font-bold text-white/5"
            >
              ?
            </span>
            <div key={active} className="rise relative">
              <h3 className="mb-6 text-3xl text-balance">{questions[active].question}</h3>
              <Answer {...questions[active]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Answer({ why, answer }) {
  return (
    <>
      <p className="font-semibold text-amber">Why it matters</p>
      <p className="mt-1 text-white/80 lg:text-lg">{why}</p>
      <p className="mt-6 font-semibold text-amber">Our answer</p>
      <p className="mt-1 leading-relaxed lg:text-xl">{answer}</p>
    </>
  );
}
