import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";

const pillars = [
  {
    icon: "/images/aboutpage/eye.gif",
    alt: "Our Vision icon",
    title: "OUR VISION",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    icon: "/images/aboutpage/mission.gif",
    alt: "Our Mission icon",
    title: "OUR MISSION",
    text: "To deliver standardized, unbiased, and authenticated skill evaluations in secure environments so employers and professionals connect with trust.",
  },
  {
    icon: "/images/aboutpage/purpose.gif",
    alt: "Our Purpose icon",
    title: "OUR PURPOSE",
    text: "To create measurable stakeholder value by simplifying technical hiring, eliminating redundant interviews, and verifying real-world capabilities.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden">
        <Image
          src="/images/aboutpage/about_video.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#001d4a]/70 z-0" />

        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 max-w-md opacity-20 pointer-events-none hidden md:block">
          <Image
            src="/images/homepage/home_globe.gif"
            alt=""
            width={480}
            height={360}
            className="w-full h-auto object-contain"
            unoptimized
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-white/90 mb-7 leading-relaxed">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services?mode=signup"
              className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#e13250] transition-all shadow-lg"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Purpose Cards */}
      <section className="w-full bg-[#f4f8ff] py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-2xl shadow-md hover:shadow-xl border border-[#c3dfff]/60 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-[#f4f8ff] flex items-center justify-center overflow-hidden mb-4 p-2 shrink-0">
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={96}
                  height={96}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </div>
              <h2 className="text-[#00418d] text-lg font-bold mb-2.5 group-hover:text-white transition-colors duration-300">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about-us"
        className="w-full bg-white py-10 md:py-14 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <span className="inline-block mb-2.5 px-3 py-1 rounded-full bg-[#c3dfff]/60 text-[#00418d] text-xs font-semibold uppercase tracking-wide">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                About Us
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                accuracy, fairness, and integrity across secure testing
                environments.
              </p>
              <blockquote className="border-l-4 border-[#f73e5d] pl-4 py-1 my-4 text-gray-700 italic">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </blockquote>
              <p className="text-sm font-semibold text-[#00418d]">
                — Venugopal B A
                <span className="block font-normal text-gray-500">
                  CEO, SkillKwiz
                </span>
              </p>
            </div>

            <div className="flex justify-center items-center gap-3 sm:gap-4">
              <div className="w-1/3 max-w-[155px] animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  width={171}
                  height={463}
                  className="rounded-xl w-full h-auto shadow-md"
                />
              </div>
              <div className="w-1/3 max-w-[165px] animate-float-delay-1">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Team hands united"
                  width={179}
                  height={527}
                  className="rounded-xl w-full h-auto shadow-lg"
                />
              </div>
              <div className="w-1/3 max-w-[155px] animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Teamworking together"
                  width={179}
                  height={469}
                  className="rounded-xl w-full h-auto shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-[#f4f8ff] py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
            <div className="w-full max-w-[280px] shrink-0">
              <div className="rounded-2xl overflow-hidden shadow-xl bg-[#f73e5d]">
                <div className="p-3 pb-0">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={453}
                    height={399}
                    className="w-full h-auto rounded-t-xl object-cover"
                  />
                </div>
                <div className="text-white text-center py-3 font-bold">
                  <span className="block text-lg leading-tight">Venugopal B A</span>
                  <span className="text-xs font-medium uppercase tracking-wider text-white/90">
                    Chief Executive Officer
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-[#00418d]">
                Leadership Message
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-2">
              See SkillKwiz in Action
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Learn how our standardized, proctored assessments verify real-world
              skills and simplify hiring decisions.
            </p>
          </div>
          <AboutVideoPlayer />
        </div>
      </section>
    </div>
  );
}
