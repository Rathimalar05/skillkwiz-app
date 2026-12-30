"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Download } from "lucide-react";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  gender: "male" | "female";
  jobFamily: string;
  skills: string[];
  percentile: number;
  location: string;
  color: string;
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz (Sample)",
    gender: "male",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj Kumar",
    initial: "M",
    company: "SkillKwiz (Sample)",
    gender: "male",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 88,
    location: "Bangalore",
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro Nair",
    initial: "K",
    company: "SkillKwiz (Sample)",
    gender: "female",
    jobFamily: "data",
    skills: ["Python", "SQL", "Java"],
    percentile: 91,
    location: "Hyderabad",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi Verma",
    initial: "R",
    company: "SkillKwiz (Sample)",
    gender: "male",
    jobFamily: "software",
    skills: ["C#", "Python", "SQL"],
    percentile: 82,
    location: "Bangalore",
    color: "bg-blue-800",
  },
];

const allSkills = ["C#", "Java", "SQL", "Python"];

export default function EmployerCandidateList() {
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleGender = (gender: string) => {
    setGenderFilters((prev) =>
      prev.includes(gender) ? prev.filter((g) => g !== gender) : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setLocationFilter("");
    setJobFamily("");
    setGenderFilters([]);
    setSelectedSkills([]);
  };

  const filteredCandidates = useMemo(() => {
    return candidates.filter((c) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      const loc = locationFilter.trim().toLowerCase();
      const matchesLoc = !loc || c.location.toLowerCase().includes(loc);
      const matchesFamily = !jobFamily || c.jobFamily === jobFamily;
      const matchesGender =
        genderFilters.length === 0 || genderFilters.includes(c.gender);
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((skill) => c.skills.includes(skill));
      return (
        matchesQuery &&
        matchesLoc &&
        matchesFamily &&
        matchesGender &&
        matchesSkills
      );
    });
  }, [query, locationFilter, jobFamily, genderFilters, selectedSkills]);

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] border border-white/15 rounded-2xl overflow-hidden mb-6 p-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 flex items-center px-3 py-2 bg-white/5 rounded-xl">
            <Search className="w-4 h-4 mr-2 text-gray-300 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Candidate name or skill"
              aria-label="Search candidate name or skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-gray-400"
            />
          </div>

          <div className="md:col-span-3 flex items-center px-3 py-2 bg-white/5 rounded-xl">
            <MapPin className="w-4 h-4 mr-2 text-gray-300 shrink-0" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Location"
              aria-label="Filter by location"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-gray-400"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={jobFamily}
              onChange={(e) => setJobFamily(e.target.value)}
              aria-label="Filter by job family"
              className="w-full bg-[#24395f] border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
            >
              <option value="">All Roles</option>
              <option value="software">Software</option>
              <option value="data">Data Science</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-gray-200 hover:text-white px-3 py-2"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-[#1e3a6e]/90 border border-white/15 rounded-xl overflow-hidden">
            <div className="px-4 py-3 text-lg font-semibold border-b border-white/15">
              Filters
            </div>

            <div className="p-4 border-b border-white/15">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[#f6c648] mb-3">
                Gender
              </h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 accent-[#f6c648]"
                  />
                  Male
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 accent-[#f6c648]"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[#f6c648] mb-3">
                Skills
              </h3>
              <div className="space-y-2 text-sm">
                {allSkills.map((skill) => (
                  <label key={skill} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 accent-[#f6c648]"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-4">
          {filteredCandidates.length === 0 ? (
            <div className="bg-white/10 rounded-xl p-8 text-center text-white/90">
              No candidates match the selected filters.{" "}
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#f6c648] font-semibold underline ml-1"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#1e3a6e]/90 border border-white/15 rounded-xl p-4 sm:p-5 hover:border-[#f6c648]/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold shrink-0 shadow-md`}
                    >
                      {candidate.initial}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">
                        {candidate.name}
                      </h3>
                      <p className="text-sm text-[#c3dfff]">{candidate.company}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs sm:text-sm text-white/90">
                        <span>Skills: {candidate.skills.join(", ")}</span>
                        <span>Percentile: {candidate.percentile}th</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#f6c648]" />
                          {candidate.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href="/downloads/SkillKwiz-Report.pdf"
                    download="SkillKwiz-Report.pdf"
                    className="inline-flex items-center justify-center gap-2 bg-[#00a8e8] hover:bg-[#0092cc] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-md shrink-0 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    View Report
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
