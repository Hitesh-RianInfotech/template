export default function Benefits() {
  const benefits = [
    "Generate Leads, Post Content, Follow-Up, And Close Deals Without Burnout.",
    "Run Your Agency, Consulting, Or Coaching Business — Without Hiring.",
    "Just Plug In The Prompts, Copy-Paste The Scripts, And Deploy.",
    "Use With Free ChatGPT Account — No Tools Or Tech Required."
  ];

  return (
    <section className="bg-[#121212] text-white py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-8 md:mb-12 leading-snug">
          Experience a{" "}
          <span className="text-brand">Full Business Transformation</span>{" "}
          by Installing These{" "}
          <span className="text-brand">Pre-Trained AI Agents</span>{" "}
          in Your Workflow.
        </h2>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 bg-black border border-brand rounded-lg p-4 md:p-6 text-left"
            >
              {/* Check Icon */}
              <div className="shrink-0 flex justify-center bg-brand rounded-xl items-center w-6 h-6 text-black">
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

              {/* Text */}
              <p className="text-sm sm:text-base md:text-lg text-gray-100 leading-relaxed">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
