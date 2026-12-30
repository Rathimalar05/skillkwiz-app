"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    iconAlt: "Skill Library icon",
    description:
      "Access our extensive library of over 3,000 skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    desktopRotate: -5,
    desktopOffsetY: 16,
    zIndex: 10,
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    iconAlt: "Secure Testing shield icon",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification, government IDs, and security numbers validated throughout the test.",
    desktopRotate: 0,
    desktopOffsetY: 0,
    zIndex: 20,
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    iconAlt: "Flexible Pricing icon",
    description:
      "Our pricing model scales with your needs. Pay only for what you use with our credit-based system, or choose our Enterprise plan for unlimited testing and custom features.",
    desktopRotate: 5,
    desktopOffsetY: 16,
    zIndex: 10,
  },
];

export default function WhyChooseSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="relative py-16 md:py-20 overflow-x-clip bg-white">
      {/* Top blue background band */}
      <div className="absolute top-0 left-0 right-0 h-[34%] sm:h-[36%] overflow-hidden">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#001f5c]/35" />
      </div>

      {/* Bottom blue background band with subtle globe */}
      <div className="absolute bottom-0 left-0 right-0 h-[34%] sm:h-[36%] overflow-hidden">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#001f5c]/35" />
        <div className="absolute inset-0 flex justify-center items-start pt-4 opacity-50 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            aria-hidden="true"
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center text-white mb-12 md:mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose Skill<span className="text-[#f73e5d]">Kwiz</span>?
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can make
            in your organization.
          </p>
        </motion.div>

        {/* Three Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16 md:mb-20">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 36, rotate: 0 }}
              whileInView={{
                opacity: 1,
                y: isDesktop ? feature.desktopOffsetY : 0,
                rotate: isDesktop ? feature.desktopRotate : 0,
              }}
              whileHover={{
                y: -10,
                rotate: 0,
                scale: 1.03,
                transition: { type: "spring", stiffness: 280, damping: 20 },
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ zIndex: feature.zIndex }}
              className="relative bg-white rounded-2xl p-6 sm:p-7 text-gray-800 shadow-2xl border border-[#c3dfff]/70 flex flex-col items-center text-center min-h-[340px] md:min-h-[370px] hover:z-30 cursor-default"
            >
              <div className="w-20 h-20 bg-[#c3dfff]/60 rounded-full flex items-center justify-center overflow-hidden mb-5 shrink-0 ring-4 ring-[#c3dfff]/30">
                <img
                  src={feature.icon}
                  alt={feature.iconAlt}
                  className="w-16 h-16 object-contain"
                />
              </div>

              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed flex-grow">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center text-white pt-6 md:pt-8"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-7 text-sm sm:text-base text-white/90 leading-relaxed">
            Take the first step towards transforming your hiring process. Make
            selections with confidence on our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f6c648] text-[#00418d] px-8 py-3 rounded-full font-bold hover:bg-[#ffda66] transition-all shadow-lg"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
