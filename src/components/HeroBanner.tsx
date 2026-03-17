"use client";

import { useState, useEffect } from "react";

const bannerSlides = [
  {
    id: 1,
    title: "扎实开展树立和践行正确政绩观学习教育",
    bgColor: "linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)",
  },
  {
    id: 2,
    title: "长江大学2026年招生进行中",
    bgColor: "linear-gradient(135deg, #146d9d 0%, #0a4d6d 100%)",
  },
  {
    id: 3,
    title: "深入学习贯彻党的二十大精神",
    bgColor: "linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[400px] md:h-[450px] overflow-hidden">
      {bannerSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: slide.bgColor }}
        >
          {/* Decorative Elements */}
          <div className="absolute inset-0">
            {/* Stars */}
            <div className="absolute top-8 left-8 text-yellow-400 opacity-30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div className="absolute top-16 left-24 text-yellow-400 opacity-20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div className="absolute top-12 left-40 text-yellow-400 opacity-25">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            {/* Building silhouette at bottom */}
            <div className="absolute bottom-0 left-0 right-0">
              <svg viewBox="0 0 1440 200" className="w-full h-32 text-yellow-600 opacity-40">
                <path
                  fill="currentColor"
                  d="M0,200 L0,160 L100,160 L100,120 L120,120 L120,100 L140,100 L140,80 L160,80 L160,60 L200,60 L200,80 L240,80 L240,100 L260,100 L260,120 L280,120 L280,160 L400,160 L400,140 L420,140 L420,100 L500,100 L500,140 L520,140 L520,160 L700,160 L700,120 L720,120 L720,80 L800,80 L800,120 L820,120 L820,160 L1000,160 L1000,100 L1100,100 L1100,160 L1200,160 L1200,140 L1300,140 L1300,160 L1440,160 L1440,200 Z"
                />
              </svg>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex items-center justify-center h-full">
            <h2 className="text-3xl md:text-5xl font-bold text-yellow-400 tracking-wider text-center px-4 drop-shadow-lg">
              {slide.title}
            </h2>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {bannerSlides.map((_, index) => (
          <button
            type="button"
            key={`slide-${bannerSlides[index].id}`}
            onClick={() => setCurrentSlide(index)}
            className={`w-10 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white"
                : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
