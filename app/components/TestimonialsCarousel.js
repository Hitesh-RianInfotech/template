"use client";

import Image from "next/image";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { useEffect } from "react";

// Autoplay plugin for continuous rightward scroll
function AutoPlay(slider) {
  let rafId;
  let last;
  const speed = 1; // pixels per frame

  function update(t) {
    if (!last) last = t;
    const dt = t - last;
    last = t;
    // move to the right continuously
    slider.moveToIdx(slider.track.details.abs + dt * (speed / 16), true);
    rafId = requestAnimationFrame(update);
  }

  slider.on("created", () => {
    rafId = requestAnimationFrame(update);
  });
  slider.on("destroyed", () => {
    cancelAnimationFrame(rafId);
  });
}

export default function TestimonialsCarousel() {
  // Use only available images; duplicate to create a long loop
  const testimonials = [
    "/images/s1.png",
    "/images/s2.png",
    "/images/s3.png",
    "/images/s4.png",
    "/images/s5.png",
    "/images/s6.png",
  ];

  const [sliderRef] = useKeenSlider(
    {
      loop: true,
      renderMode: "performance",
      drag: false,
      slides: { perView: 1.2, spacing: 16 },
      breakpoints: {
        "(min-width: 640px)": { slides: { perView: 2, spacing: 20 } },
        "(min-width: 768px)": { slides: { perView: 2.5, spacing: 24 } },
        "(min-width: 1024px)": { slides: { perView: 3, spacing: 24 } },
      },
    },
    [AutoPlay]
  );

  useEffect(() => {}, []);

  return (
    <section className="bg-black text-white py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
          HAVE A LOOK AT WHAT MY STUDENTS HAVE TO SAY ABOUT ME
        </h2>
      </div>

      <div ref={sliderRef} className="keen-slider px-4 md:px-8">
        {testimonials.map((src, index) => (
          <div key={index} className="keen-slider__slide">
            <div className="rounded-xl overflow-hidden w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] mx-auto">
              <Image
                width={1200}
                height={800}
                src={src}
                alt={`Testimonial ${index + 1}`}
                className="w-full h-auto object-cover"
                priority={index < 3}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
