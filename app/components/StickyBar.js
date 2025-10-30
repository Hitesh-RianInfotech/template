'use client';
import { useState, useEffect } from 'react';
import CTAButton from './CTAButton';

export default function StickyBar() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 32, seconds: 5 });
  const [currentName, setCurrentName] = useState("Harshita");

  const names = [
    "Harshita",
    "Rohit",
    "Priya",
    "Aman",
    "Sneha",
    "Ravi",
    "Neha",
    "Karan",
    "Anjali",
    "Rahul",
  ];

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Random name changer every 7 seconds
  useEffect(() => {
    const nameInterval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      setCurrentName(randomName);
    }, 3000);
    return () => clearInterval(nameInterval);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-brand z-50 shadow-[0_-2px_10px_rgba(244,142,23,0.3)]">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-8 py-2 md:py-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">

        {/* Left Section */}
        <div className="text-center md:text-left text-white">
          <p className="text-xs sm:text-sm md:text-lg font-medium">
            Spots going fast –{" "}
            <span className="text-brand font-semibold transition-all duration-300">
              {currentName} just joined!
            </span>
          </p>
          <p className="text-lg sm:text-2xl md:text-3xl font-bold mt-0.5">
            <span className="line-through text-gray-500 mr-2">₹1999/-</span>
            <span className="text-white">₹299/-</span>
          </p>
        </div>

        {/* Timer */}
        <div className="flex bg-brand rounded-lg px-1 py-0.5 items-center gap-1">
          <div className="bg-white text-black font-bold text-base sm:text-2xl px-2.5 py-0.5 rounded-md border-2 border-brand text-center w-[56px] sm:w-[70px]">
            {String(timeLeft.minutes).padStart(2, '0')}
            <p className="text-[10px] sm:text-xs font-medium text-gray-700 ">Minutes</p>
          </div>
          <div className="bg-white text-black font-bold text-base sm:text-2xl px-2.5 py-0.5 rounded-md border-2 border-brand text-center w-[56px] sm:w-[70px]">
            {String(timeLeft.seconds).padStart(2, '0')}
            <p className="text-[10px] sm:text-xs font-medium text-gray-700 ">Seconds</p>
          </div>
        </div>

        {/* CTA Button */}
        <CTAButton
          variant="custom"
          className="bg-linear-to-r from-brand to-brand text-white font-semibold px-4 md:px-12 py-2 md:py-4 rounded-lg text-xs sm:text-base md:text-lg transition-all hover:scale-[1.03] shadow-[0_0_10px_rgba(244,142,23,0.6)]"
        >
          I WANT THIS BUNDLE
        </CTAButton>
      </div>
    </div>
  );
}
