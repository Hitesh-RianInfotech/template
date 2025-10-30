"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="bg-[#0d0d0d] text-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-10 md:mb-16 uppercase tracking-wide leading-snug">
          About Your Coach
        </h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Column - Image + Name */}
          <div className="text-center">
            <Image 
              width={1000}
              height={1000}
              src="/images/s3.png"
              alt="Raj Gupta"
              className="rounded-lg w-full max-w-sm mx-auto shadow-lg"
            />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-4 md:mt-6">RAJ GUPTA</h3>
            <p className="text-gray-300 mt-1 md:mt-2 text-base md:text-lg">AI Expert</p>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-4 md:space-y-5 text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg">
            <p className="text-brand font-semibold">
              Meet Raj Gupta – India’s Trusted Lead Generation & AI Expert.
            </p>

            <p>
              Raj Gupta started his career just like many of us — by working hard
              in sales for 5 years. That’s where he learned how to talk to
              customers, close deals, and build real business skills.
            </p>

            <p>
              After gaining this experience, he started his own marketing agency,
              and today he proudly works with{" "}
              <span className="text-brand font-semibold">50+ top coaches</span>{" "}
              from all over India, helping them grow their businesses.
            </p>

            <p>
              But Raj didn’t stop there. He saw that AI is the future and started
              learning and teaching how AI tools and AI agents can help businesses
              get more leads, appointments, and sales – all on autopilot.
            </p>

            <p>
              He started his own coaching and consulting business, where he now
              guides{" "}
              <span className="text-brand font-semibold">
                200+ people personally
              </span>{" "}
              and has{" "}
              <span className="text-brand font-semibold">
                trained over 15,000+ people
              </span>{" "}
              through his online workshops, like the LinkedIn & AI Workshop and AI
              Agents Workshop.
            </p>

            <p>
              <span className="text-brand font-semibold">
                Raj is the creator of CashGPT and other AI tools
              </span>{" "}
              that help business owners save time, get more clients, and grow
              faster. His first book{" "}
              <span className="text-brand font-semibold">“Cash GPT”</span> has
              already sold over 800 copies, and now his new book —{" "}
              <span className="text-brand font-semibold">
                “The LinkedIn Sales Machine”
              </span>{" "}
              — shows step-by-step how to get clients using LinkedIn and AI.
            </p>

            <p>
              Today,{" "}
              <span className="text-brand font-semibold">
                Raj Gupta is known as a Lead Generation and AI Expert
              </span>{" "}
              who is helping Indian coaches, consultants, and business owners grow
              faster, smarter, and stress-free using AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
