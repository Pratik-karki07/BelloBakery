"use client";

import { useState, useEffect } from "react";

export default function HomepageCarousel() {
  const slides = ["/carousel/Cake.jpg", "/carousel/Donut.jpg", "/carousel/Pastry.jpg", "/carousel/Cupcake.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="w-full overflow-hidden mt-20">
      <div className="relative w-full overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((src, index) => (
            <div
              key={index}
              className="min-w-full shrink-0 relative flex items-center justify-center"
            >
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="max-w-full max-h-150 w-auto h-auto object-contain"
              />
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 flex gap-2 bg-black/30 px-3 py-2 rounded-full">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1 rounded-2xl transition-all ${
                currentIndex === index ? "w-8 bg-white" : "w-1 bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}