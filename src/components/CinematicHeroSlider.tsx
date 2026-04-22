"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    title: "Crafting Landmark Addresses for Elevated Living",
    subtitle: "PrimeTrust Properties Ltd designs exceptional residences for those who demand timeless value.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=80"
  },
  {
    title: "Architecture That Balances Prestige and Purpose",
    subtitle: "From skyline-defining towers to intimate enclaves, every detail is composed with intent.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80"
  },
  {
    title: "Invest in Spaces That Endure Beyond Trends",
    subtitle: "Quiet luxury materials, thoughtful planning, and uncompromising execution create lasting trust.",
    image:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=2000&q=80"
  }
];

export default function CinematicHeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const touchEnd = useRef<{ x: number; y: number } | null>(null);

  const goToNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPreviousSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [activeSlide]);

  const handleTouchStart: React.TouchEventHandler<HTMLElement> = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    touchEnd.current = null;
  };

  const handleTouchMove: React.TouchEventHandler<HTMLElement> = (event) => {
    const touch = event.touches[0];
    touchEnd.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) {
      return;
    }

    const deltaX = touchStart.current.x - touchEnd.current.x;
    const deltaY = touchStart.current.y - touchEnd.current.y;
    const swipeThreshold = 38;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > swipeThreshold) {
      if (deltaX > 0) {
        goToNextSlide();
      } else {
        goToPreviousSlide();
      }
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-charcoal"
      style={{ touchAction: "pan-y" }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[activeSlide].image}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slides[activeSlide].image}
            alt={slides[activeSlide].title}
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/30 to-charcoal/72" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-5 pb-24 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="max-w-[19.5rem] text-pearl sm:max-w-2xl lg:max-w-4xl">
          <motion.h1
            key={`title-${activeSlide}`}
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="font-[family:var(--font-logo)] text-[2.1rem] leading-[1.08] sm:text-4xl sm:leading-tight lg:text-6xl"
          >
            {slides[activeSlide].title}
          </motion.h1>

          <motion.p
            key={`subtitle-${activeSlide}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, ease: "easeOut", delay: 0.5 }}
            className="mt-5 max-w-[18rem] text-[10px] uppercase tracking-[0.13em] text-pearl/85 sm:mt-6 sm:max-w-2xl sm:text-sm sm:tracking-[0.16em] lg:text-base"
          >
            {slides[activeSlide].subtitle}
          </motion.p>
        </div>
      </div>

      <motion.div
        animate={{ opacity: [0.45, 1, 0.45], y: [0, 4, 0], scale: [0.985, 1, 0.985] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center text-pearl sm:bottom-8 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll Down</span>
        <span className="mt-3 h-10 w-px bg-pearl/75" />
      </motion.div>

      <div className="absolute bottom-7 right-5 z-10 flex gap-2 sm:bottom-10 sm:right-6 lg:right-10">
        {slides.map((_, index) => (
          <button
            key={`dot-${index}`}
            onClick={() => setActiveSlide(index)}
            className="flex h-7 items-center"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span className={`h-[2px] transition-all duration-300 ${index === activeSlide ? "w-10 bg-accent" : "w-6 bg-pearl/45"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}