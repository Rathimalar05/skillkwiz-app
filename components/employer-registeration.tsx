"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [authDetails, setAuthDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");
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
    if (!company.trim()) {
      setError("Please enter your company name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    onSubmit();
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setAuthorized(null);
    setAuthDetails("");
    setDepartment("Human Resources");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white" noValidate>
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employer Registration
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

        {/* Company Field */}
        <div>
          <label htmlFor="empr-company" className="block mb-1.5 text-sm font-medium">
            Company <span className="text-[#f73e5d]">*</span>
          </label>
          <input
            id="empr-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name"
            required
            className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="empr-email" className="block mb-1.5 text-sm font-medium">
            Email <span className="text-[#f73e5d]">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <input
              id="empr-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Work Email"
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
          <label htmlFor="empr-phone" className="block mb-1.5 text-sm font-medium">
            Phone <span className="text-[#f73e5d]">*</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <input
              id="empr-phone"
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

        {/* Authorization */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">
            Are you Authorized to Pay?
          </span>
          <div className="flex items-center space-x-6 mb-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="authorized"
                className="accent-[#f6c648]"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
              />
              Yes
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="authorized"
                className="accent-[#f6c648]"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
              />
              No
            </label>
          </div>
          {authorized === "yes" && (
            <input
              type="text"
              value={authDetails}
              onChange={(e) => setAuthDetails(e.target.value)}
              placeholder="Authorization Details"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          )}
        </div>

        {/* Department */}
        <div>
          <label htmlFor="empr-department" className="block mb-1.5 text-sm font-medium">
            Department
          </label>
          <select
            id="empr-department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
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
