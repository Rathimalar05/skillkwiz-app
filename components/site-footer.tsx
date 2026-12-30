import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-sm text-white/90 mb-4 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="text-sm">
              <a href="mailto:info@skillkwiz.com" className="hover:underline">
                Contact
              </a>
              <span className="mx-2 text-white/60">|</span>
              <a href="mailto:sales@skillkwiz.com" className="hover:underline">
                Sales
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:underline text-white/90 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline text-white/90 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:underline text-white/90 hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:underline text-white/90 hover:text-white">
                  Blog &amp; Resources
                </Link>
              </li>
              <li>
                <Link href="/services?mode=signup" className="hover:underline text-white/90 hover:text-white">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-white/90">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a href="mailto:info@skillkwiz.com" className="hover:underline text-white">
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a href="tel:+919740377330" className="hover:underline text-white">
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-center text-white/80">
          Copyright © 2025 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
