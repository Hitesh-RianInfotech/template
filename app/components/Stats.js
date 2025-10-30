'use client';
import { useState, useEffect } from 'react';

export default function Stats() {
  const results = [
    "Booked 12+ Strategy Calls In One Week From Dead Leads",
    "Replaced ₹50,000/Month In VA + Tools With Just 3 Agents",
    "Created A Viral Carousel + 7 DMs From One LinkedIn Post",
    "Built A Sales Funnel + Landing Page In Under 30 Minutes",
    "Closed 2 High-Ticket Clients Using The Objection Handler GPT"
  ];

  return (
    <section className="bg-white text-black py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold mb-8 md:mb-12 tracking-tight leading-snug">
          <span className="text-black">RESULTS</span>{" "}
          <span className="font-semibold text-gray-900">USERS ARE SEEING</span>
        </h2>

        {/* Result Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto mb-8">
          {results.slice(0, 4).map((result, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-black border border-brand rounded-lg p-3 md:p-5"
            >
              <div className="text-black rounded-xl bg-brand">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                {result}
              </p>
            </div>
          ))}
        </div>

        {/* Center Single Result */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-3 bg-black border border-brand rounded-lg p-3 md:p-5 max-w-2xl">
            <div className="text-black rounded-xl bg-brand">
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-relaxed">
              {results[4]}
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div>
          <button className="bg-brand hover:bg-brand/90 text-black font-bold text-base md:text-lg px-8 md:px-10 py-3 md:py-4 rounded-md transition-all shadow-md mb-3">
            YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-
          </button>
          <p className="text-gray-800 text-xs sm:text-sm md:text-base font-medium">
            Get Lifetime Access + All 4 Bonus Trainings Instantly
          </p>
        </div>
      </div>
    </section>
  );
}
