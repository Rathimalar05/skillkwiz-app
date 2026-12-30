"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";

interface EmployerAssessmentRequestProps {
  onSuccess?: (candidateName: string) => void;
}

const availableSkills = ["C++", "Python", "Java", "C#", "SQL", "React", "AWS"];

export default function EmployerAssessmentRequest({
  onSuccess,
}: EmployerAssessmentRequestProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C++", "Python"]);
  const [error, setError] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter the candidate's first and last name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid candidate email address.");
      return;
    }
    if (selectedSkills.length === 0) {
      setError("Please select at least one skill to assess.");
      return;
    }

    onSuccess?.(`${firstName.trim()} ${lastName.trim()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white" noValidate>
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Employer Skill Assessment Request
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
        {/* Candidate Name */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">
            Candidate Name <span className="text-[#f73e5d]">*</span>
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              aria-label="Candidate First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
            <input
              type="text"
              aria-label="Candidate Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="req-email" className="block mb-1.5 text-sm font-medium">
              Candidate Email <span className="text-[#f73e5d]">*</span>
            </label>
            <input
              id="req-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>

          <div>
            <label htmlFor="req-phone" className="block mb-1.5 text-sm font-medium">
              Candidate Phone
            </label>
            <input
              id="req-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter Phone No."
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            />
          </div>
        </div>

        {/* Candidate ID */}
        <div>
          <label htmlFor="req-id" className="block mb-1.5 text-sm font-medium">
            Candidate ID Type
          </label>
          <select
            id="req-id"
            className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>PAN Card</option>
            <option>Aadhar Card</option>
            <option>Voter ID</option>
            <option>Passport</option>
          </select>
        </div>

        {/* Upload Resume */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">Upload Resume</span>
          <label className="w-full bg-[#1e2a45] border border-dashed border-white/30 rounded-lg px-4 py-3 text-white hover:bg-[#273657] flex items-center cursor-pointer transition-colors">
            <Upload className="w-5 h-5 mr-2.5 text-[#f6c648] shrink-0" />
            <span className="truncate text-sm">
              {resumeName || "Upload candidate resume (.pdf, .doc, .docx)"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeName(e.target.files?.[0]?.name || "")}
            />
          </label>
        </div>

        {/* Skills Selection */}
        <div>
          <span className="block mb-1.5 text-sm font-medium">
            Skills to Assess <span className="text-[#f73e5d]">*</span>
          </span>
          <div className="bg-[#1e2a45] border border-white/20 rounded-lg p-4">
            <div className="flex flex-wrap gap-2">
              {availableSkills.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 transition-colors ${
                      active
                        ? "bg-[#f6c648] text-[#00418d]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <span>{skill}</span>
                    {active && <X className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cost Unit & Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="req-cost" className="block mb-1.5 text-sm font-medium">
              Cost Unit
            </label>
            <select
              id="req-cost"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option>HR – Talent Acquisition (TA-BU1)</option>
              <option>Finance – Recruitment (TA-BU2)</option>
              <option>Operations – Staffing (TA-BU3)</option>
            </select>
          </div>
          <div>
            <label htmlFor="req-card" className="block mb-1.5 text-sm font-medium">
              Billing Method (Preview)
            </label>
            <select
              id="req-card"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option>Corporate Credit Card</option>
              <option>Enterprise Plan Credits</option>
              <option>Prepaid Assessment Credits</option>
            </select>
          </div>
        </div>

        {/* Authorization Note */}
        <p className="text-center text-xs sm:text-sm text-white/80 bg-white/5 rounded-lg p-3">
          Preview notice: no payment is processed. In production, submitting this
          request authorizes Delos Infosystems Private Limited for the skill
          assessment fee.
        </p>

        {/* Submit */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-12 py-3 rounded-full bg-[#f73e5d] hover:bg-[#e13250] text-white font-semibold transition-colors shadow-md"
          >
            Submit Request
          </button>
        </div>
      </div>
    </form>
  );
}
