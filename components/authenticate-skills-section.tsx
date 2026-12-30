"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 md:py-20 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Pair of Images (skills_1 & skills_2) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              whileHover={{ y: -8, scale: 1.04, rotate: -1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] w-full max-w-[220px] mx-auto drop-shadow-xl"
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Developer working on technical assessment on a laptop"
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                className="object-contain"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 24, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              whileHover={{ y: -8, scale: 1.04, rotate: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] w-full max-w-[220px] mx-auto lg:mt-10 drop-shadow-xl"
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional reviewing digital assessment framework"
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                className="object-contain"
              />
            </motion.div>
          </div>

          {/* Center Heading & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center px-2 sm:px-4 z-10"
          >
            <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#c3dfff]/60 text-[#00418d] text-xs font-semibold uppercase tracking-wide">
              Verified Evaluations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-5 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 text-base leading-relaxed max-w-md mx-auto">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right Pair of Images (skills_3 & skills_4) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, x: 20, y: 24, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              whileHover={{ y: -8, scale: 1.04, rotate: -1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] w-full max-w-[220px] mx-auto lg:mt-10 drop-shadow-xl"
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Candidate solving problems on a digital tablet"
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                className="object-contain"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              whileHover={{ y: -8, scale: 1.04, rotate: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] w-full max-w-[220px] mx-auto drop-shadow-xl"
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Professional analyzing skill reports at workstation"
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                className="object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
