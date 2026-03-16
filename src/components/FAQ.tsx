"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do I need any experience with mindfulness or therapy?",
    a: "Not at all. Our sessions are designed for beginners and meet you exactly where you are. No prior experience needed.",
  },
  {
    q: "Can I bring my baby?",
    a: "Absolutely. Babies are welcome at every session. We expect noise, feeding breaks, and all the beautiful chaos that comes with a newborn.",
  },
  {
    q: "How soon postpartum can I join?",
    a: "You can join as early as you feel ready — whether that's 2 weeks or 2 years postpartum. There's no expiration on needing support.",
  },
  {
    q: "Are the sessions covered by insurance?",
    a: "Many of our sessions qualify for insurance reimbursement through your mental health benefits. We provide superbills for out-of-network claims.",
  },
  {
    q: "What if I cry the entire time?",
    a: "Then you cry the entire time, and that's completely okay. Many moms do, especially in their first session. Tears are welcome here.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            FAQ
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900">
            Common questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-sage-100 pb-4">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left flex items-center justify-between py-3 group"
              >
                <span className="font-medium text-sage-900 group-hover:text-sage-700 transition-colors pr-4">
                  {faq.q}
                </span>
                <svg
                  className={`w-5 h-5 text-sage-400 flex-shrink-0 transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
              {open === i && (
                <p className="text-sage-600 leading-relaxed pb-2 pr-8">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
