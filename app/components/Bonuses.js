export default function Bonuses() {
  const bonuses = [
    {
      number: "#1",
      title: "4-Hour AI Agent Sprint Training",
      description:
        "Set up your entire AI business engine in just one focused session Value: ₹1999",
    },
    {
      number: "#2",
      title: "3-Hour LinkedIn AI Domination Workshop",
      description:
        "Turn your LinkedIn into a lead magnet using AI + content bots Value: ₹1999",
    },
    {
      number: "#3",
      title: "n8n Lead Gen Automation Masterclass",
      description:
        "Learn how to build your own AI-powered automation workflows (zero code) Value: ₹2999",
    },
    {
      number: "#4",
      title: "The 100M Prompt Vault",
      description:
        "Includes 100+ proven prompts inspired by Hormozi, Brunson, Godin, Ogilvy & more. Value: ₹2999",
    },
    {
      number: "#5",
      title: "100-150 Appointments on Automation Each Month",
      description:
        "Start your appointment fill in 2 easy steps. You’ll get 2 lectures of 10 min where step-by-step you can automate the whole appointment process.",
    },
  ];

  return (
    <section className="bg-white text-black py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-center mb-8 md:mb-12 text-[#00AEEF] uppercase tracking-wide leading-snug">
          BONUSES INCLUDED
        </h2>

        {/* Bonus Cards */}
        <div className="space-y-6 md:space-y-8">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-neutral-900 to-black text-white rounded-2xl p-6 md:p-8 shadow-lg hover:scale-[1.02] transition-transform duration-300"
            >
              <p className="text-xl sm:text-2xl font-bold text-gray-300 mb-2 md:mb-3">
                {bonus.number}
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-brand mb-1 md:mb-2">
                {bonus.title}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
                {bonus.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
