"use client";

import { motion } from "framer-motion";
import { User, MapPin, Calendar, Edit3 } from "lucide-react";

interface ProfileHeaderProps {
  profile: {
    full_name: string;
    age: number;
    gender: string;
    city_name: string;
    city_state: string;
  };
  memberSince: string;
  examType: "jee" | "neet";
  onEditClick: () => void;
}

export default function ProfileHeader({
  profile,
  memberSince,
  examType,
  onEditClick,
}: ProfileHeaderProps) {
  // Get initials from name
  const initials = profile.full_name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Format member since date
  const memberDate = new Date(memberSince);
  const formattedDate = memberDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
    >
      {/* Banner */}
      <div
        className={`h-24 bg-gradient-to-r ${
          examType === "jee"
            ? "from-blue-500 via-indigo-500 to-purple-600"
            : "from-rose-500 via-pink-500 to-orange-500"
        }`}
      />

      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
          {/* Avatar */}
          <div
            className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${
              examType === "jee"
                ? "from-blue-500 to-indigo-600"
                : "from-rose-500 to-orange-500"
            } flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white`}
          >
            {initials}
          </div>

          {/* Name & Info */}
          <div className="flex-1 pt-2 sm:pt-0">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {profile.full_name}
                </h1>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {profile.age} years
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profile.city_name}, {profile.city_state}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Member since {formattedDate}
                  </span>
                </div>
              </div>

              <button
                onClick={onEditClick}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Edit Button */}
        <button
          onClick={onEditClick}
          className="sm:hidden w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm transition-colors"
        >
          <Edit3 className="w-4 h-4" />
          Edit Profile
        </button>
      </div>
    </motion.div>
  );
}
