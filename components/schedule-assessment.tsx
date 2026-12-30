"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";

interface ScheduleAssessmentProps {
  onSuccess?: (companyName: string) => void;
}

const companies = [
  { id: "microsoft", name: "Microsoft", skills: "C#, SQL Server, Web2.0, and React" },
  { id: "google", name: "Google", skills: "Python, Data Structures, Cloud, and Go" },
  { id: "amazon", name: "Amazon", skills: "Java, AWS, Distributed Systems, and SQL" },
  { id: "meta", name: "Meta", skills: "JavaScript, React, GraphQL, and Algorithms" },
];

export default function ScheduleAssessment({ onSuccess }: ScheduleAssessmentProps) {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("");
  const [centre, setCentre] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState<string | null>(null);

  const currentCompany = companies.find((c) => c.id === selectedCompany) || companies[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!zipCode) {
      setError("Please select your area zip code.");
      return;
    }
    if (!centre) {
      setError("Please select a testing centre.");
      return;
    }
    if (!date) {
      setError("Please select your preferred assessment date.");
      return;
    }
    if (!time) {
      setError("Please select your preferred assessment time.");
      return;
    }

    onSuccess?.(currentCompany.name);
  };

  return (
    <form onSubmit={handleSubmit} className="text-white" noValidate>
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        Register for your preferred skill assessment slot
      </p>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg bg-[#f73e5d]/25 border border-[#f73e5d]/70 px-4 py-3 text-sm text-white"
        >
          {error}
        </div>
      )}

      <div className="space-y-6">
        <p className="text-center text-sm sm:text-base text-white/95">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below—you can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {companies.map((company) => (
            <button
              key={company.id}
              type="button"
              className={`flex items-center justify-center gap-2 bg-[#1e2a45] rounded-lg px-4 py-3 text-white text-sm font-medium hover:bg-[#273657] transition-all border ${
                selectedCompany === company.id
                  ? "border-green-400 ring-2 ring-green-400/40"
                  : "border-white/20"
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-3 h-3 rounded-full shrink-0 ${
                  selectedCompany === company.id ? "bg-green-400" : "bg-gray-500"
                }`}
              />
              {company.name}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#00418d]/70 border border-[#c3dfff]/30 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
          <p className="text-sm text-white/95">
            {currentCompany.name} has authorized you to take an assessment for{" "}
            <strong className="text-[#f6c648]">{currentCompany.skills}</strong>.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sched-country" className="block mb-1.5 text-sm font-medium">
                Select Country
              </label>
              <select
                id="sched-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              >
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </div>

            <div>
              <label htmlFor="sched-zip" className="block mb-1.5 text-sm font-medium">
                Select Zip Code <span className="text-[#f73e5d]">*</span>
              </label>
              <select
                id="sched-zip"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              >
                <option value="">Select your area&apos;s Zip code</option>
                <option value="560041">560041 - Jayanagar, Bangalore</option>
                <option value="110001">110001 - Central Delhi</option>
                <option value="400001">400001 - Fort, Mumbai</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sched-centre" className="block mb-1.5 text-sm font-medium">
              Select Testing Centre <span className="text-[#f73e5d]">*</span>
            </label>
            <select
              id="sched-centre"
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option value="">Select your Centre</option>
              <option value="SkillKwiz Center - Jayanagar">
                SkillKwiz Secure Center – Jayanagar
              </option>
              <option value="SkillKwiz Center - Indiranagar">
                SkillKwiz Secure Center – Indiranagar
              </option>
              <option value="SkillKwiz Center - Connaught Place">
                SkillKwiz Secure Center – Connaught Place
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sched-date" className="block mb-1.5 text-sm font-medium">
                Select a Date <span className="text-[#f73e5d]">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#f6c648] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="sched-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#1e2a45] border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="sched-time" className="block mb-1.5 text-sm font-medium">
                Select Time <span className="text-[#f73e5d]">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-[#f6c648] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="sched-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-[#1e2a45] border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="px-14 py-3 rounded-full bg-[#f73e5d] hover:bg-[#e13250] text-white font-semibold transition-colors shadow-md"
          >
            Submit Schedule
          </button>
        </div>
      </div>
    </form>
  );
}
