"use client";

import Image from "next/image";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { useEffect } from "react";

// Smooth continuous autoplay plugin using track.to for seamless looping
function SmoothAutoPlay(slider) {
  let rafId;
  let lastTs;
  // Speed in slides per millisecond (tune smaller for slower movement)
  const speed = 0.0001; 

  function step(ts) {
    if (!lastTs) lastTs = ts;
    const dt = ts - lastTs;
    lastTs = ts;
    const track = slider.track;
    // Advance position continuously; Keen handles looping with loop: true
    track.to(track.details.position + dt * speed, true);
    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!rafId) rafId = requestAnimationFrame(step);
  }
  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = undefined;
    }
  }

  slider.on("created", start);
  slider.on("destroyed", stop);
  slider.on("dragStarted", stop);
  slider.on("dragEnded", () => {
    lastTs = undefined;
    start();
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
      drag: true,
      slides: { perView: 1.2, spacing: 16 },
      breakpoints: {
        "(min-width: 640px)": { slides: { perView: 2, spacing: 20 } },
        "(min-width: 768px)": { slides: { perView: 2.5, spacing: 24 } },
        "(min-width: 1024px)": { slides: { perView: 3, spacing: 24 } },
      },
    },
    [SmoothAutoPlay]
  );

  useEffect(() => {}, []);

  return (
    <section className="bg-black text-white py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8 md:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-snug">
          HAVE A LOOK AT WHAT MY STUDENTS HAVE TO SAY ABOUT ME
        </h2>
      </div>

      <div ref={sliderRef} className="keen-slider px-2 sm:px-4 md:px-8">
        {testimonials.map((src, index) => (
          <div key={index} className="keen-slider__slide">
            <div className="rounded-xl overflow-hidden w-[240px] sm:w-[300px] md:w-[360px] lg:w-[400px] mx-auto">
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
