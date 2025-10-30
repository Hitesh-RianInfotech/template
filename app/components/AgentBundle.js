// components/AgentBundle.jsx
export default function AgentBundle() {
  const categories = [
    {
      title: "LEAD GENERATION AGENTS",
      color: "bg-[#e67e22]",
      agents: [
        "LinkedIn Lead Extractor GPT",
        "ICP Persona Generator GPT",
        "Warm Lead Revival Bot",
        "Email + DM Script Writer GPT",
        "Quiz Funnel GPT",
        "Competitor Research Bot",
      ],
    },
    {
      title: "AUTOMATION & OPS AGENTS",
      color: "bg-[#f1c40f]",
      agents: [
        "Landing Page Copy GPT",
        "Funnel Planner GPT",
        "Webinar & VSL Script GPT",
        "CRM Pipeline Organizer GPT",
        "Zapier + n8n Integrator Bot",
        "SOP Writer GPT",
      ],
    },
    {
      title: "CONTENT CREATION & MARKETING AGENTS",
      color: "bg-[#e67e22]",
      agents: [
        "Viral Content Generator GPT (60/30/10 Formula)",
        "Carousel Builder GPT",
        "Story & Hook Generator",
        "Transcript to Post GPT",
        "Ad Copy GPT (Meta, IG, YT)",
        "Content Calendar Builder",
      ],
    },
    {
      title: "SALES & MONETIZATION AGENTS",
      color: "bg-[#f1c40f]",
      agents: [
        "Sales Call Script GPT",
        "Objection Handling GPT",
        "Offer Builder GPT (Hormozi Model)",
        "High-Ticket Closer Script GPT",
        "Proposal & Pricing GPT",
        "Follow-Up Email + DM Bot",
      ],
    },
  ];

  return (
    <section className="bg-black text-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-10 md:mb-14 uppercase leading-snug">
          Inside This <span className="text-brand">AI Agent Bundle</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`${category.color} text-black p-6 md:p-8 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform`}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6 text-center uppercase">
                {category.title}
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {category.agents.map((agent, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-3 hover:translate-x-2 transition-transform"
                  >
                    <span className="text-base sm:text-lg font-bold">✔</span>
                    <span className="font-medium text-sm sm:text-base">{agent}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
