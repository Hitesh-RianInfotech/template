"use client";
import { useState, useEffect } from "react";

export default function Pricing() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 37, seconds: 6 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-black text-white py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 text-center">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-3 md:mb-4 text-brand leading-snug">
          Get Everything for Just <span className="text-brand">₹299</span>
        </h2>

        {/* Normal Price */}
        <p className="text-xl sm:text-2xl md:text-3xl text-red-500 font-bold mb-3 md:mb-4">
          Normal Price: <span className="line-through">₹11,296/-</span>
        </p>

        {/* Subtitle */}
        <p className="text-base md:text-xl text-gray-300 mb-6 md:mb-8">
          No Monthly Fees. No Extra Tools. Works With Free ChatGPT.
        </p>

        {/* Timer */}
        <div className="flex justify-center items-center space-x-4 md:space-x-6 mb-8">
          {/* Timer */}
        <div className="flex bg-brand rounded-lg px-1.5 py-1 items-center gap-1">
          <div className="bg-white text-black font-bold text-lg sm:text-2xl px-3 py-1 rounded-md border-2 border-brand text-center w-[64px] sm:w-[70px]">
            {String(timeLeft.minutes).padStart(2, '0')}
            <p className="text-xs font-medium text-gray-700 ">Minutes</p>
          </div>
          <div className="bg-white text-black font-bold text-lg sm:text-2xl px-3 py-1 rounded-md border-2 border-brand text-center w-[64px] sm:w-[70px]">
            {String(timeLeft.seconds).padStart(2, '0')}
            <p className="text-xs font-medium text-gray-700 ">Seconds</p>
          </div>
        </div>
        </div>

        {/* Button */}
        <button className="bg-brand hover:bg-brand/90 text-black px-8 md:px-10 py-3 md:py-4 rounded-lg text-base md:text-xl font-bold transition-all shadow-lg mb-4">
          YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-
        </button>

        {/* Footer Text */}
        <p className="text-gray-400 text-xs sm:text-sm md:text-base">
          Download + Access Instantly
        </p>
      </div>
    </section>
  );
}
