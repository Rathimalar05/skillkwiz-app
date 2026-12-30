import { Edit } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-xl p-6">
        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0 border-4 border-white/40 shadow-lg">
          <Image
            src="/images/homepage/5.png"
            alt="Employer profile avatar"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex justify-center md:justify-between items-center gap-3 mb-1">
            <h1 className="text-3xl sm:text-4xl font-bold">Robert Jane</h1>
            <button
              type="button"
              aria-label="Edit profile"
              className="text-white/90 hover:text-[#f6c648] p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl text-[#f6c648] font-medium mb-4">
            Amazon
          </h2>

          <div className="space-y-2 text-sm sm:text-base">
            <p>
              <span className="font-semibold text-white">Department: </span>
              <span className="text-white/90">Human Resource</span>
            </p>
            <p>
              <span className="font-semibold text-white">Contact No: </span>
              <span className="text-white/90">+91-6380101407</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
