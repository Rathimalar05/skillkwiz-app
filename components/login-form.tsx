"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Info, User, Building2 } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  onSwitchToSignUp: (userType: "employer" | "employee") => void;
}

export default function LoginForm({
  onLogin,
  onSwitchToSignUp,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold text-center mb-2">Sign In</h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        Access the SkillKwiz {userType === "employer" ? "Employer" : "Employee"} Portal
      </p>

      {/* Honest preview notice */}
      <div className="mb-5 rounded-lg bg-[#00418d]/60 border border-[#c3dfff]/40 px-3.5 py-2.5 text-xs text-white/90 flex items-start gap-2">
        <Info className="w-4 h-4 text-[#f6c648] shrink-0 mt-0.5" />
        <span>
          Preview mode: no live authentication backend is connected. Enter any
          valid email and 6+ character password to explore the portal UI.
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg bg-[#f73e5d]/25 border border-[#f73e5d]/70 px-3.5 py-2.5 text-sm text-white"
        >
          {error}
        </div>
      )}

      {infoMessage && (
        <div
          role="status"
          className="mb-4 rounded-lg bg-[#c3dfff]/20 border border-[#c3dfff]/50 px-3.5 py-2.5 text-sm text-white"
        >
          {infoMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              userType === "employee"
                ? "bg-[#f6c648] text-[#00418d] shadow-md"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <User className="w-4 h-4" /> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              userType === "employer"
                ? "bg-[#f6c648] text-[#00418d] shadow-md"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <Building2 className="w-4 h-4" /> Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="portal-email" className="block mb-1.5 text-sm font-medium">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="portal-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="portal-password" className="block mb-1.5 text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="portal-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full bg-[#1e2a45] border border-white/20 rounded-lg pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-300 hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            onClick={() =>
              setInfoMessage(
                "Password recovery requires a connected email backend. Please contact info@skillkwiz.com."
              )
            }
            className="text-[#c3dfff] hover:text-white hover:underline text-sm"
          >
            Forgot Password?
          </button>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-[#f73e5d] hover:bg-[#e13250] text-white font-semibold transition-colors shadow-md"
        >
          Sign In
        </button>

        {/* Sign Up Switch */}
        <div className="text-center pt-1">
          <p className="text-gray-200 text-sm">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => onSwitchToSignUp(userType)}
              className="text-[#f6c648] hover:underline font-semibold"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
