'use client';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Q. Do I Need ChatGPT Plus?",
      answer: "Nope! These prompts work perfectly with the free version of ChatGPT."
    },
    {
      question: "Q. I'm Not Tech-Savvy. Can I Still Use This?",
      answer: "Absolutely! Just copy and paste — no setup, coding, or technical knowledge needed."
    },
    {
      question: "Q. How Fast Can I Get Results?",
      answer: "You can set up your first AI agent in under 10 minutes and start seeing results instantly."
    },
    {
      question: "Q. Can This Replace My VA or Team?",
      answer: "Yes. Many users have replaced ₹10K–₹50K/month VAs or writers using just 3–5 AI agents."
    },
    {
      question: "Q. Is It Beginner-Friendly?",
      answer: "100%! You’ll get a full setup guide plus live training replays to follow along easily."
    }
  ];

  return (
    <section className="bg-white text-black py-12 md:py-20 md:28 md:mb-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 leading-snug">
          Frequently Asked Questions
        </h2>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-black rounded-md overflow-hidden">
              <button
                className="w-full bg-black text-white text-left p-3 sm:p-4 md:p-5 flex justify-between items-center hover:bg-gray-900 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-sm sm:text-base md:text-lg font-semibold">{faq.question}</span>
                <svg
                  className={`w-4 h-4 sm:w-5 sm:h-5 transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="bg-gray-100 text-gray-800 px-3 sm:px-4 md:px-6 py-3 md:py-4">
                  <p className="text-sm md:text-base leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 md:mt-12">
          <button className="bg-brand hover:bg-brand/90 text-black font-bold px-8 md:px-10 py-3 md:py-5 rounded-md text-base md:text-xl transition-all shadow-md">
            YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-
          </button>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-2">
            Click to Download Instantly – Limited Time Offer
          </p>
        </div>
      </div>
    </section>
  );
}
