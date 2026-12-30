"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";
import { motion } from "framer-motion";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
  onClose?: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
  onClose,
}: SuccessMessageProps) {
  const handleClose = onClose || onContinue;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={handleClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-2xl bg-white text-gray-800 shadow-2xl overflow-hidden border border-[#c3dfff]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top brand accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#00418d] via-[#00a8e8] to-[#f73e5d]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close thank you popup"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-[#00418d] hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-7 sm:p-8 text-center">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center ring-8 ring-green-50">
              <CheckCircle className="w-11 h-11 text-green-600" />
            </div>
          </div>

          <h2
            id="thank-you-modal-title"
            className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3"
          >
            {title}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mb-7 leading-relaxed">
            {message}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onContinue}
              className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-[#00418d] text-white hover:bg-[#042578] font-semibold transition-colors shadow-md"
            >
              {buttonText}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
