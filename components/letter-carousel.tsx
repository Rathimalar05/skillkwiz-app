"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface CarouselSlide {
  badge: string;
  letters: string[];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  ctaLabel: string;
  ctaHref: string;
}

const slides: CarouselSlide[] = [
  {
    badge: "Skill Assessment",
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description:
      "Evaluate your knowledge with our comprehensive skill assessments, delivered in secure and authenticated testing environments.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Verified Skill Assessment identity and candidate credential",
    accentColor: "#00418d",
    ctaLabel: "Start an Assessment",
    ctaHref: "/services",
  },
  {
    badge: "Quiz Excellence",
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description:
      "Build confidence with interactive quizzes designed to assess real, practical skills accurately.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Candidate selection and laptop-based SkillKwiz quiz",
    accentColor: "#0066cc",
    ctaLabel: "Explore Quizzes",
    ctaHref: "/services",
  },
  {
    badge: "Learning Journey",
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description:
      "Improve continuously through structured assessments, personalized feedback, and verified progress.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates completing assessments in a secure SkillKwiz testing center",
    accentColor: "#f73e5d",
    ctaLabel: "View Services",
    ctaHref: "/services",
  },
  {
    badge: "Hiring Simplified",
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description:
      "Connect verified skills with the right opportunities and make faster, more confident hiring decisions.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Verified skill library and simplified hiring with a tested certificate",
    accentColor: "#042578",
    ctaLabel: "Get Started",
    ctaHref: "/services",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentSlide) return;
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const active = slides[currentSlide];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-white shadow-xl border border-[#c3dfff]/70"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="SkillKwiz Feature Highlights"
    >
      {/* Top brand accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#00418d] via-[#00a8e8] to-[#f73e5d]" />

      <div className="relative min-h-[470px] sm:min-h-[450px] md:min-h-[410px] lg:min-h-[400px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 items-center min-h-[470px] sm:min-h-[450px] md:min-h-[410px] lg:min-h-[400px]"
          >
            {/* Left Content Column */}
            <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-[#00418d] via-[#0c357a] to-[#042578] text-white flex flex-col justify-center h-full order-2 md:order-1 pb-14 md:pb-12">
              <span className="inline-block w-fit mb-4 px-3.5 py-1 rounded-full bg-white/15 text-[#f6c648] text-xs font-semibold tracking-wide uppercase">
                {active.badge}
              </span>

              {/* Signature SkillKwiz Letter Tiles */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5">
                {active.letters.map((letter, idx) => (
                  <motion.span
                    key={`${currentSlide}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.28 }}
                    className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg bg-white text-[#00418d] text-lg sm:text-xl font-extrabold shadow-md border-b-4 border-[#f6c648]"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mb-3 leading-tight text-white">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-6 max-w-lg">
                {active.description}
              </p>

              <div>
                <Link
                  href={active.ctaHref}
                  className="inline-flex items-center justify-center bg-[#f73e5d] hover:bg-[#e13250] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors shadow-md"
                >
                  {active.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Right Image Column - Crisp, uncropped white-background artwork */}
            <div className="md:col-span-6 bg-white flex items-center justify-center p-6 sm:p-8 lg:p-10 h-[230px] sm:h-[260px] md:h-full order-1 md:order-2">
              <div className="relative w-full h-full min-h-[190px] md:min-h-[300px]">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                  priority={currentSlide === 0}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Previous / Next Buttons */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#00418d] p-2 sm:p-2.5 rounded-full shadow-lg border border-gray-100 z-20 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#00418d] p-2 sm:p-2.5 rounded-full shadow-lg border border-gray-100 z-20 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-3.5 left-0 right-0 flex items-center justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${
                index === currentSlide
                  ? "w-8 bg-[#f73e5d]"
                  : "w-2.5 bg-[#c3dfff] hover:bg-[#00418d]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
