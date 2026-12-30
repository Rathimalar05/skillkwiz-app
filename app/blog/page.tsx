"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";

const featuredPosts = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    downloadUrl: "/downloads/why-upskilling-matters-2025.pdf",
    filename: "why-upskilling-matters-2025.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    downloadUrl: "/downloads/psychology-behind-gamification.pdf",
    filename: "psychology-behind-gamification.pdf",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    downloadUrl: "/downloads/soft-skills-vs-hard-skills.pdf",
    filename: "soft-skills-vs-hard-skills.pdf",
  },
];

const secondaryPosts = [
  {
    img: "/images/blogpage/4.png",
    alt: "Tech skills",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    downloadUrl: "/downloads/top-10-tech-skills-2025.pdf",
    filename: "top-10-tech-skills-2025.pdf",
  },
  {
    img: "/images/blogpage/5.png",
    alt: "Learning motivation",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    downloadUrl: "/downloads/stay-motivated-learning-new-skills.pdf",
    filename: "stay-motivated-learning-new-skills.pdf",
  },
];

const knowledgeArticles = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    tag: "Trends to Watch in 2025",
    title: "The Future of Online Learning",
    downloadUrl: "/downloads/future-of-online-learning-2025.pdf",
    filename: "future-of-online-learning-2025.pdf",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    tag: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
    downloadUrl: "/downloads/5-essential-skills-career-2025.pdf",
    filename: "5-essential-skills-career-2025.pdf",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    tag: "Trends to Watch in 2025",
    title: "How Gamification Enhances Learning & Engagement",
    downloadUrl: "/downloads/gamification-learning-engagement.pdf",
    filename: "gamification-learning-engagement.pdf",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Career boost",
    tag: "Trends to Watch in 2025",
    title: "Continuous Career Growth Blueprint",
    downloadUrl: "/downloads/5-essential-skills-career-2025.pdf",
    filename: "5-essential-skills-career-2025.pdf",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    tag: "Trends to Watch in 2025",
    title: "The Power of Microlearning",
    downloadUrl: "/downloads/power-of-microlearning.pdf",
    filename: "power-of-microlearning.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    tag: "Trends to Watch in 2025",
    title: "Revolutionizing the Way We Learn",
    downloadUrl: "/downloads/revolutionizing-the-way-we-learn.pdf",
    filename: "revolutionizing-the-way-we-learn.pdf",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-28 sm:w-44 bg-[#00418d]" : "w-14 sm:w-20 bg-[#c3dfff]"
    }`;

  return (
    <div className="bg-white overflow-x-hidden">
      <section className="w-full py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header & Featured Posts */}
          <div className="mb-14">
            <h1 className="text-3xl md:text-4xl font-bold text-[#042578] text-center mb-3">
              Mastering Knowledge &amp; Growth
            </h1>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
              In a world of constant change, continuous learning is the key to
              success. Click any blue guide link below to download a sample PDF
              resource.
            </p>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mb-10" aria-hidden="true">
              {featuredPosts.map((_, index) => (
                <div key={index} className={indicatorClasses(index)} />
              ))}
            </div>

            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredPosts.map((post, index) => (
                <article
                  key={post.title}
                  className="flex flex-col group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 transition-all"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={600}
                      height={375}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h2 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                      {post.title}
                    </h2>
                    <a
                      href={post.downloadUrl}
                      download={post.filename}
                      className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] hover:text-[#f73e5d] font-semibold hover:underline transition-colors w-fit"
                    >
                      <span>{post.subtitle}</span>
                      <Download className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Secondary Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            {secondaryPosts.map((post) => (
              <article
                key={post.title}
                className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 transition-all group"
              >
                <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={post.img}
                    alt={post.alt}
                    width={800}
                    height={400}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {post.title}
                  </h2>
                  <a
                    href={post.downloadUrl}
                    download={post.filename}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] hover:text-[#f73e5d] font-semibold hover:underline transition-colors w-fit"
                  >
                    <span>{post.subtitle}</span>
                    <Download className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Knowledge Articles */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#042578] mb-3">
              Downloadable Learning Guides
            </h2>
            <p className="text-gray-600 max-w-3xl mb-8 leading-relaxed">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and download our concise sample PDF guides to support
              your personal and professional journey.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {knowledgeArticles.map((article) => (
                <article
                  key={article.title}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#f4f8ff] hover:bg-[#e8f1ff] border border-[#c3dfff]/60 transition-colors"
                >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-white">
                    <Image
                      src={article.img}
                      alt={article.alt}
                      width={96}
                      height={96}
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      {article.tag}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5 leading-snug">
                      {article.title}
                    </h3>
                    <a
                      href={article.downloadUrl}
                      download={article.filename}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00418d] hover:text-[#f73e5d] hover:underline transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>Download PDF Guide</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
