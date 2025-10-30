'use client';

export default function CheckBoxes() {
  const boxes = [
    "Tired Of Writing DMs, Emails, Content, Landing Pages Manually?",
    "Struggled With Funnel Tools, Sales Copy, Or Automation Systems?",
    "Want To Scale With Systems But Don’t Know Where To Start?",
    "Don’t Have Time To Learn A New Tool Or Build Everything From Scratch?",
    "Want Leads, Content, Sales Calls Without Hiring A Team?",
    "Tried Growth Hacks Before, But They Didn’t Deliver Sustainable Results?"
  ];

  return (
    <section className="bg-black text-white py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-8 md:mb-10 leading-snug">
          Check All Boxes Where Your Answer Is <span className="text-brand">YES!</span>
        </h2>

        {/* Grid Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-10 md:mb-12 max-w-4xl mx-auto">
          {boxes.map((text, index) => (
            <div
              key={index}
              className="bg-white text-[#1a1a1a] rounded-lg py-3 px-5 text-sm sm:text-base md:text-lg font-medium hover:shadow-lg transition-shadow"
            >
              {text}
            </div>
          ))}
        </div>

        {/* Subheading */}
        <p className="text-gray-300 text-base md:text-lg mb-6">
          If You Checked ANY Of These Boxes, You’re Invited To Join The
        </p>

        {/* Plug & Play Line */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-2">
          PLUG & PLAY <span className="text-brand">AI AGENT SYSTEM</span> FOR SOLOPRENEURS
        </h3>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-8">
          Once The Timer Hits Zero, Price Will Increase To ₹2000/-
        </p>

        {/* CTA */}
        <button className="bg-brand hover:bg-brand/90 text-black font-bold text-base md:text-xl px-8 md:px-10 py-3 md:py-4 rounded-md transition-all shadow-md mb-3">
          YES! I WANT THIS AI SYSTEM FOR JUST ₹299/-
        </button>
        <p className="text-gray-300 text-xs sm:text-sm md:text-base">
          Claim Lifetime Access + FREE Prompt Vault
        </p>
      </div>
    </section>
  );
}
