"use client";

import { useState } from "react";
import { Upload, CheckCircle2 } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter both your first and last name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    onNext();
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setResumeName("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white" noValidate>
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employee Registration
      </h1>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg bg-[#f73e5d]/25 border border-[#f73e5d]/70 px-4 py-3 text-sm text-white"
        >
          {error}
        </div>
      )}

      <div className="space-y-5">
        {/* Name Fields */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">
            Name <span className="text-[#f73e5d]">*</span>
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              aria-label="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              required
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <input
              type="text"
              aria-label="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              required
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="emp-email" className="block mb-1.5 text-sm font-medium">
            Email <span className="text-[#f73e5d]">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <input
              id="emp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              required
              className="flex-1 bg-[#1e2a45] border border-white/20 rounded-lg sm:rounded-r-none px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              className="bg-[#00418d] hover:bg-[#042578] border border-white/20 rounded-lg sm:rounded-l-none px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              onClick={() => {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                  setError("Enter a valid email before requesting an OTP.");
                  return;
                }
                setError(null);
                setEmailOtpSent(true);
              }}
            >
              {emailOtpSent ? "OTP Preview" : "Get OTP"}
            </button>
          </div>
          {emailOtpSent && (
            <p className="mt-2 text-xs text-[#f6c648] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              OTP delivery requires a connected email backend. You may proceed to submit this form in preview mode.
            </p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="emp-phone" className="block mb-1.5 text-sm font-medium">
            Phone <span className="text-[#f73e5d]">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <input
              id="emp-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              required
              className="flex-1 bg-[#1e2a45] border border-white/20 rounded-lg sm:rounded-r-none px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <button
              type="button"
              className="bg-[#00418d] hover:bg-[#042578] border border-white/20 rounded-lg sm:rounded-l-none px-5 py-3 text-sm font-medium text-white transition-colors whitespace-nowrap"
              onClick={() => {
                if (phone.replace(/\D/g, "").length < 7) {
                  setError("Enter a valid phone number before requesting an OTP.");
                  return;
                }
                setError(null);
                setPhoneOtpSent(true);
              }}
            >
              {phoneOtpSent ? "OTP Preview" : "Get OTP"}
            </button>
          </div>
          {phoneOtpSent && (
            <p className="mt-2 text-xs text-[#f6c648] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              SMS OTP delivery requires a connected telephony backend.
            </p>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">Upload Resume (Optional)</span>
          <label className="w-full bg-[#1e2a45] border border-dashed border-white/30 rounded-lg px-4 py-3 text-white hover:bg-[#273657] flex items-center cursor-pointer transition-colors">
            <Upload className="w-5 h-5 mr-2.5 text-[#f6c648] shrink-0" />
            <span className="truncate text-sm">
              {resumeName || "Upload your Resume (.pdf, .doc, .docx)"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name || "")}
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-full bg-[#f73e5d] hover:bg-[#e13250] text-white font-semibold transition-colors shadow-md"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}
