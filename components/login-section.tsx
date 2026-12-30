"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Info, ArrowRight } from "lucide-react";

type AuthMode = "signin" | "signup";
type AccountType = "employee" | "employer";

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [accountType, setAccountType] = useState<AccountType>("employee");
  const [showPassword, setShowPassword] = useState(false);

  // Sign In state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Sign Up state
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Validation & feedback
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setNotice(null);
    setShowPassword(false);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!isValidEmail(loginEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (loginPassword.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setNotice(
      "Authentication backend is not connected in this environment. Use the Services portal to preview the Employee and Employer workflows."
    );
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (accountType === "employer" && company.trim().length < 2) {
      setError("Please enter your company name.");
      return;
    }
    if (!isValidEmail(signupEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (signupPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (signupPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setNotice(
      "Your details passed validation, but account creation requires a connected backend service. Continue to the full registration form on the Services page."
    );
  };

  return (
    <section className="py-16 bg-[#000c2a] overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left Side - Light Professional Illustration */}
          <div className="bg-gradient-to-br from-[#f0f7ff] via-white to-[#e6f2ff] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <div className="relative w-full max-w-md aspect-[4/3] mb-4">
              <Image
                src="/images/login-visual.png"
                alt="Professionals reviewing verified skill assessment analytics and certificates"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-contain"
              />
            </div>
            <h3 className="text-xl font-bold text-[#00418d] mb-2">
              Build Trust Through Verified Skills
            </h3>
            <p className="text-sm text-gray-600 max-w-sm leading-relaxed">
              Connect employers and professionals with standardized assessments,
              verified credentials, and actionable skill reports.
            </p>
          </div>

          {/* Right Side - Sign In / Sign Up Panel */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex flex-col justify-center">
            {/* Mode Tabs */}
            <div
              className="grid grid-cols-2 bg-white/10 p-1 rounded-xl mb-6"
              role="tablist"
              aria-label="Account access mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signin"}
                onClick={() => switchMode("signin")}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === "signin"
                    ? "bg-white text-[#00418d] shadow-sm"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                onClick={() => switchMode("signup")}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === "signup"
                    ? "bg-white text-[#00418d] shadow-sm"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Sign Up
              </button>
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">
              {mode === "signin" ? "Sign in to SkillKwiz" : "Create your account"}
            </h2>
            <p className="text-sm text-white/80 mb-5">
              {mode === "signin"
                ? "Access your assessments, candidates, and reports."
                : "Get started as a candidate or hiring employer."}
            </p>

            {/* Validation Error Banner */}
            {error && (
              <div
                role="alert"
                className="mb-4 rounded-lg bg-[#f73e5d]/20 border border-[#f73e5d]/60 text-white px-3.5 py-2.5 text-sm"
              >
                {error}
              </div>
            )}

            {/* Honest Backend Status Notice */}
            {notice && (
              <div
                role="status"
                className="mb-4 rounded-lg bg-[#c3dfff]/15 border border-[#c3dfff]/50 text-white px-3.5 py-3 text-xs sm:text-sm space-y-2"
              >
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#f6c648] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{notice}</p>
                </div>
                <Link
                  href={`/services?mode=${mode === "signup" ? "signup" : "login"}`}
                  className="inline-flex items-center gap-1 text-[#f6c648] font-semibold hover:underline"
                >
                  Open Services Portal <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {mode === "signin" ? (
              <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="home-login-email"
                    className="block text-sm font-medium text-white mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full bg-white text-gray-900 px-3.5 py-2.5 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-login-password"
                    className="block text-sm font-medium text-white mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="home-login-password"
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full bg-white text-gray-900 px-3.5 py-2.5 pr-10 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-[#00418d]"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-white/95 cursor-pointer gap-2">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#f73e5d]"
                    />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setNotice(
                        "Password reset requires a connected backend email service. Please contact info@skillkwiz.com for assistance."
                      );
                    }}
                    className="text-[#c3dfff] hover:text-white hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white py-2.5 rounded-lg font-semibold transition-colors shadow-md"
                >
                  Sign In
                </button>

                <p className="text-center text-sm text-white/90 pt-1">
                  New to SkillKwiz?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    className="text-[#f6c648] font-semibold hover:underline"
                  >
                    Create an account
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-3.5" noValidate>
                {/* Employee / Employer Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAccountType("employee")}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      accountType === "employee"
                        ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                        : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                    }`}
                  >
                    Employee
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountType("employer")}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      accountType === "employer"
                        ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                        : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                    }`}
                  >
                    Employer
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="home-signup-name"
                    className="block text-sm font-medium text-white mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="home-signup-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-white text-gray-900 px-3.5 py-2 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                {accountType === "employer" && (
                  <div>
                    <label
                      htmlFor="home-signup-company"
                      className="block text-sm font-medium text-white mb-1"
                    >
                      Company Name
                    </label>
                    <input
                      id="home-signup-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Enter your company name"
                      required
                      className="w-full bg-white text-gray-900 px-3.5 py-2 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="home-signup-email"
                    className="block text-sm font-medium text-white mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-signup-email"
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full bg-white text-gray-900 px-3.5 py-2 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="home-signup-password"
                      className="block text-sm font-medium text-white mb-1"
                    >
                      Password
                    </label>
                    <input
                      id="home-signup-password"
                      type={showPassword ? "text" : "password"}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      autoComplete="new-password"
                      required
                      className="w-full bg-white text-gray-900 px-3.5 py-2 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-signup-confirm"
                      className="block text-sm font-medium text-white mb-1"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="home-signup-confirm"
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      autoComplete="new-password"
                      required
                      className="w-full bg-white text-gray-900 px-3.5 py-2 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] hover:bg-[#e13250] text-white py-2.5 rounded-lg font-semibold transition-colors shadow-md"
                >
                  Continue to Sign Up
                </button>

                <div className="text-center text-xs sm:text-sm text-white/90 space-y-1">
                  <p>
                    Prefer the full registration form?{" "}
                    <Link
                      href="/services?mode=signup"
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Go to Services
                    </Link>
                  </p>
                  <p>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      className="text-[#c3dfff] font-medium hover:text-white hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
