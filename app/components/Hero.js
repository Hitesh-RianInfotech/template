import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#161616] text-white py-12 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Top White Banner */}
        <div className="bg-white text-black inline-block rounded-full px-4 md:px-10 py-3 md:py-4 mb-8 md:mb-10 shadow-md">
          <p className="text-base sm:text-lg md:text-2xl font-bold tracking-wide leading-snug">
            ATTENTION COACHES, CONSULTANTS & AGENCY OWNERS:{" "}
            <span className="text-brand font-semibold">
              SCALE YOUR BUSINESS WITHOUT HIRING A TEAM
            </span>
          </p>
        </div>

        {/* Main Headline */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight uppercase mb-4">
          Install This{" "}
          <span className="text-brand underline decoration-brand underline-offset-4">
            Army of 30 AI Agents
          </span>{" "}
          That Run Your Content, Leads & Sales System On{" "}
          <span className="text-brand underline decoration-brand underline-offset-4">
            Autopilot
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base md:text-xl text-gray-200 mt-6 md:mt-8 mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed">
          Copy & Paste My Plug-and-Play AI Sales Team For Just ₹299 — Built Using The Brains Of 100+ Top Marketers & Proven To Generate Clients Without Burnout Or Complexity
        </p>

        {/* Optional Image Section (preview box) */}
        <div className="flex justify-center">
          <div className="relative max-w-5xl w-full border border-brand/40 rounded-2xl bg-[#0a0a0a] p-4 sm:p-6 md:p-10 shadow-[0_0_25px_rgba(244,142,23,0.25)] text-center">
              {/* Product Image */}
              <Image width={1000} height={1000}
                src="/images/1.png" // Replace with your real image
                alt="AI Agents System Preview"
                className="rounded-lg mx-auto max-w-full h-auto mb-8"
              />

              {/* Button inside the image section */}
              <button className="bg-brand hover:bg-brand/90 text-black font-semibold text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-md transition-all shadow-md mb-3">
                YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-
              </button>

              {/* Subtext */}
              <p className="text-gray-300 text-xs sm:text-sm">
                Get Lifetime Access + All 4 Bonus Trainings Instantly
              </p>
            </div>
        </div>
      </div>
    </section>
  );
}
