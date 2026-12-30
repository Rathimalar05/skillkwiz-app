"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronLeft, LogOut } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

type PopupState = {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
} | null;

function ServicesContent() {
  const searchParams = useSearchParams();
  const initialSignUp = searchParams.get("mode") === "signup";

  // Auth / Portal state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(initialSignUp);
  const [userType, setUserType] = useState<"employer" | "employee">("employee");

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<"registration" | "assessment">("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  // Modal Thank-You Popup
  const [popup, setPopup] = useState<PopupState>(null);

  useEffect(() => {
    if (searchParams.get("mode") === "signup" && !isLoggedIn) {
      setIsSigningUp(true);
    }
  }, [searchParams, isLoggedIn]);

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setIsSigningUp(false);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("candidates");
    } else {
      setEmployeeScreen("assessment");
    }
  };

  const handleSwitchToSignUp = (type: "employer" | "employee") => {
    setUserType(type);
    setIsSigningUp(true);
  };

  const handleEmployeeRegistrationComplete = () => {
    setPopup({
      title: "Thank You for Registering!",
      message:
        "Your employee registration details have been received in preview mode. You can now proceed to schedule your skill assessment.",
      buttonText: "Continue to Assessment",
      onContinue: () => {
        setPopup(null);
        setIsLoggedIn(true);
        setIsSigningUp(false);
        setUserType("employee");
        setEmployeeScreen("assessment");
      },
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setPopup({
      title: "Thank You for Registering!",
      message:
        "Your employer registration details have been received in preview mode. You can now explore the Employer portal and view sample candidate reports.",
      buttonText: "Continue to Portal",
      onContinue: () => {
        setPopup(null);
        setIsLoggedIn(true);
        setIsSigningUp(false);
        setUserType("employer");
        setEmployerScreen("candidates");
      },
    });
  };

  const handleScheduleSuccess = (companyName: string) => {
    setPopup({
      title: "Thank You!",
      message: `Your assessment request for ${companyName} has been submitted successfully in preview mode. Our testing team will confirm your slot details once backend scheduling is connected.`,
      buttonText: "Done",
      onContinue: () => setPopup(null),
    });
  };

  const handleEmployerRequestSuccess = (candidateName: string) => {
    setPopup({
      title: "Request Submitted!",
      message: `Thank you! The skill assessment request for ${candidateName} has been submitted in preview mode.`,
      buttonText: "View Candidate List",
      onContinue: () => {
        setPopup(null);
        setEmployerScreen("candidates");
      },
    });
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setIsSigningUp(false);
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#050e2d] relative overflow-x-hidden py-10 md:py-14">
      {/* Existing Services Background Asset */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/images/servicespage/services-bg.png"
          alt=""
          fill
          priority
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#050e2d]/70" />
      </div>

      {/* Thank-You Popup Modal */}
      {popup && (
        <SuccessMessage
          title={popup.title}
          message={popup.message}
          buttonText={popup.buttonText}
          onContinue={popup.onContinue}
          onClose={() => setPopup(null)}
        />
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {!isLoggedIn && !isSigningUp ? (
          <div className="bg-[#0c2274]/85 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-md max-w-md mx-auto shadow-2xl">
            <LoginForm
              onLogin={handleLogin}
              onSwitchToSignUp={handleSwitchToSignUp}
            />
          </div>
        ) : !isLoggedIn && isSigningUp ? (
          <div className="bg-[#0c2274]/85 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-md max-w-2xl mx-auto shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <button
                type="button"
                onClick={() => setIsSigningUp(false)}
                className="inline-flex items-center gap-1.5 text-sm text-[#c3dfff] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Sign In
              </button>

              <div className="inline-flex bg-white/10 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setUserType("employee")}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                    userType === "employee"
                      ? "bg-[#f6c648] text-[#00418d]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Employee
                </button>
                <button
                  type="button"
                  onClick={() => setUserType("employer")}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                    userType === "employer"
                      ? "bg-[#f6c648] text-[#00418d]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Employer
                </button>
              </div>
            </div>

            {userType === "employee" ? (
              <EmployeeRegistration onNext={handleEmployeeRegistrationComplete} />
            ) : (
              <EmployerRegistration onSubmit={handleEmployerRegistrationComplete} />
            )}
          </div>
        ) : (
          <>
            {/* Top Bar for Logged-In Portal */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-sm text-[#c3dfff] font-medium">
                Signed in as{" "}
                <strong className="text-[#f6c648] capitalize">{userType}</strong>{" "}
                (Preview)
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>

            {userType === "employee" ? (
              <div className="bg-[#0c2274]/85 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                <div className="flex flex-wrap gap-2 mb-6 bg-white/10 p-1 rounded-xl w-fit">
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("assessment")}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      employeeScreen === "assessment"
                        ? "bg-[#f6c648] text-[#00418d]"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    Schedule Assessment
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      employeeScreen === "registration"
                        ? "bg-[#f6c648] text-[#00418d]"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    Registration Details
                  </button>
                </div>

                {employeeScreen === "registration" ? (
                  <EmployeeRegistration onNext={handleEmployeeRegistrationComplete} />
                ) : (
                  <ScheduleAssessment onSuccess={handleScheduleSuccess} />
                )}
              </div>
            ) : (
              <>
                {/* Employer Navigation Tabs */}
                <div className="bg-white/15 backdrop-blur-md rounded-xl p-1 mb-5 border border-white/15">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("candidates")}
                      className={`py-2.5 px-4 text-center text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "candidates"
                          ? "bg-[#f6c648] text-[#00418d]"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      Candidate List
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("assessment")}
                      className={`py-2.5 px-4 text-center text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "assessment"
                          ? "bg-[#f6c648] text-[#00418d]"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      Assessment Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmployerScreen("profile")}
                      className={`py-2.5 px-4 text-center text-sm font-semibold rounded-lg transition-colors ${
                        employerScreen === "profile"
                          ? "bg-[#f6c648] text-[#00418d]"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      Profile
                    </button>
                  </div>
                </div>

                {/* Employer Content */}
                <div className="bg-[#0c2274]/85 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                  {employerScreen === "profile" && <EmployerProfile />}
                  {employerScreen === "assessment" && (
                    <EmployerAssessmentRequest
                      onSuccess={handleEmployerRequestSuccess}
                    />
                  )}
                  {employerScreen === "candidates" && <EmployerCandidateList />}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-72px)] bg-[#050e2d] flex items-center justify-center text-white">
          Loading SkillKwiz Portal...
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
