"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[520px] md:min-h-[580px] lg:min-h-[640px] text-white overflow-hidden bg-[#001d4a]">
        <Image
          src="/images/homepage/1.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001840]/80 via-[#002868]/60 to-[#001840]/40" />

        <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 relative z-10 flex items-center min-h-[520px] md:min-h-[580px] lg:min-h-[640px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full">
            <div className="text-center lg:text-left">
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs sm:text-sm font-medium text-[#f6c648]">
                Verified Skills • Trusted Globally
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-balance">
                Assessments in Secure Centers
              </h1>
              <p className="text-base sm:text-lg text-white/90 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Standardized, unbiased, and authenticated skill evaluations conducted in proctored centers so you can hire with complete confidence.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#e13250] transition-all shadow-lg"
                >
                  Get Started
                </Link>
                <Link
                  href="/about#about-us"
                  className="inline-flex items-center justify-center bg-white/15 backdrop-blur-sm border border-white/30 text-white px-7 py-3 rounded-full font-medium hover:bg-white/25 transition-all"
                >
                  About Us
                </Link>
              </div>
            </div>

            {/* Globe Visual */}
            <div className="flex justify-center items-center">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                width={520}
                height={420}
                className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain drop-shadow-2xl"
                unoptimized
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call Center Visual Showcase */}
      <section className="relative bg-white -mt-12 sm:-mt-16 md:-mt-20 z-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center">
            <Image
              src="/images/homepage/call-center.png"
              alt="Professionals taking authenticated assessments in a secure center"
              width={1280}
              height={636}
              className="w-full max-w-5xl h-auto object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* SkillKwiz Tagline + 4-Slide Banner Carousel */}
      <section className="relative bg-gradient-to-b from-white via-[#f4f8ff] to-white pt-6 pb-14 md:pb-20 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8 flex justify-start">
            <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 sm:px-8 rounded-r-full shadow-md border-l-4 border-[#00418d]">
              <h2 className="text-base sm:text-lg md:text-xl font-bold tracking-tight">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>

          <LetterCarousel />
        </div>
      </section>

      {/* Core Homepage Sections */}
      <div className="bg-white relative z-10">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
