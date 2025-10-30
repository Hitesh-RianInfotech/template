import Image from "next/image";

// components/ThreeFormsSection.jsx
export default function ThreeFormsSection() {
    const forms = [
      {
        title: "ChatGPT based AI agents",
        description: "Level 1 - Can be used with Free Version of ChatGPT",
        image: "/images/1.png", // replace with your actual image path
      },
      {
        title: "SaaS Ai Agents",
        description: "Get Free Trials (Intermediate)",
        image: "/images/1.png", // replace with your actual image path
      },
      {
        title: "Advance Ai Agents using n8n",
        description: "After what you will get",
        image: "/images/1.png", // replace with your actual image path
      },
    ];
  
    return (
      <section className="bg-white text-center py-12 md:py-20">
        {/* Heading */}
        <h3 className="text-brand text-2xl sm:text-3xl md:text-4xl font-semibold underline underline-offset-4 mb-8 md:mb-10 leading-snug">
          3 Form of AI agents
        </h3>
  
        {/* Image Cards */}
        <div className="max-w-5xl mx-auto flex flex-col space-y-8 md:space-y-10">
          {forms.map((form, index) => (
            <div
              key={index}
              className="relative w-full h-48 sm:h-56 md:h-72 lg:h-80 rounded-lg overflow-hidden shadow-lg"
            >
              {/* Background Image */}
              <Image width={1000} height={1000}
                src={form.image}
                alt={form.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
  
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white px-4">
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 md:mb-2">
                  {form.title}
                </h4>
                <p className="text-xs sm:text-sm md:text-base">{form.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  