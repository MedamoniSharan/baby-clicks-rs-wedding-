import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './ui/Buttons';

const HERO_SLIDES = [
  {
    src: '/images/hero-newborn.jpg',
    alt: 'Tender hands cradling a sleeping newborn baby wrapped in cream knitwear',
    objectPos: 'object-center',
  },
  {
    src: '/images/maternity-bump.jpg',
    alt: 'Expectant mother in flowing blush silk maternity gown at Baby Clicks Studio',
    objectPos: 'object-[50%_20%]',
  },
  {
    src: '/images/stock/newborn-blush-wrap.jpg',
    alt: 'Peaceful sleeping newborn portrait wrapped in blush-cream knitwear',
    objectPos: 'object-[50%_25%]',
  },
  {
    src: '/images/stock/baby-girl-floral.jpg',
    alt: 'Smiling baby girl in floral tulle dress surrounded by pastel balloons',
    objectPos: 'object-[50%_20%]',
  },
];

export const HeroSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="relative w-full">
      {/* Full-Bleed 100vh Pure Photography Slideshow */}
      <div className="group relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#ECE6E8]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={cn(
                'absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out',
                isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0 pointer-events-none'
              )}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className={cn('h-full w-full object-cover', slide.objectPos)}
              />
            </div>
          );
        })}

        {/* Hover-only Edge Hit Zones & Minimal Thin Chevrons */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous portrait"
          className="absolute inset-y-0 left-0 z-10 flex w-[14%] sm:w-[10%] items-center justify-start pl-3 sm:pl-6 text-white/0 transition-all duration-300 group-hover:text-white/90 focus:outline-none cursor-pointer"
        >
          <ChevronLeft className="h-7 w-7 sm:h-9 sm:w-9 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" strokeWidth={1.3} />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next portrait"
          className="absolute inset-y-0 right-0 z-10 flex w-[14%] sm:w-[10%] items-center justify-end pr-3 sm:pr-6 text-white/0 transition-all duration-300 group-hover:text-white/90 focus:outline-none cursor-pointer"
        >
          <ChevronRight className="h-7 w-7 sm:h-9 sm:w-9 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" strokeWidth={1.3} />
        </button>
      </div>
    </section>
  );
};
