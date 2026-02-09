"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, Mail, MapPin, GraduationCap, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { GraduateContext } from "@/lib/types/graduate";
import { getDegreeConfig } from "@/lib/data/graduate-data";

interface GraduateUserProfileFormProps {
  context: GraduateContext;
  onComplete: (profile: GraduateUserProfile) => void;
  onBack: () => void;
}

export interface GraduateUserProfile {
  name: string;
  email: string;
  location: string;
  collegeName: string;
}

export default function GraduateUserProfileForm({
  context,
  onComplete,
  onBack,
}: GraduateUserProfileFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const degreeConfig = getDegreeConfig(context.degree_type);
  const gradient = degreeConfig?.gradient || "from-blue-500 to-cyan-400";

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!location.trim()) newErrors.location = "Location is required";
    if (!collegeName.trim()) newErrors.collegeName = "College name is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const profile: GraduateUserProfile = {
      name: name.trim(),
      email: email.trim(),
      location: location.trim(),
      collegeName: collegeName.trim(),
    };

    // Store in sessionStorage
    sessionStorage.setItem('graduate-user-profile', JSON.stringify(profile));

    onComplete(profile);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Tell Us About Yourself</h2>
        <p className="text-lg text-slate-600">We'll use this information to personalize your analytics</p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200 max-w-2xl mx-auto"
      >
        {/* Name Field */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
            <User className="h-4 w-4" />
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            placeholder="Enter your full name"
            className={clsx(
              "w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2",
              errors.name
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
            )}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        {/* Email Field */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
            <Mail className="h-4 w-4" />
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="your.email@example.com"
            className={clsx(
              "w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2",
              errors.email
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
            )}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        {/* Location Field */}
        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
            <MapPin className="h-4 w-4" />
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location) setErrors({ ...errors, location: "" });
            }}
            placeholder="City, State"
            className={clsx(
              "w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2",
              errors.location
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
            )}
          />
          {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
        </div>

        {/* College Name Field */}
        <div className="mb-8">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
            <GraduationCap className="h-4 w-4" />
            College/University Name
          </label>
          <input
            type="text"
            value={collegeName}
            onChange={(e) => {
              setCollegeName(e.target.value);
              if (errors.collegeName) setErrors({ ...errors, collegeName: "" });
            }}
            placeholder="Enter your college or university name"
            className={clsx(
              "w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2",
              errors.collegeName
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : "border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
            )}
          />
          {errors.collegeName && <p className="mt-1 text-sm text-red-600">{errors.collegeName}</p>}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={clsx(
              "flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all",
              "bg-gradient-to-r",
              gradient
            )}
          >
            <span>Continue to Questions</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
}

