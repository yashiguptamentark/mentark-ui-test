"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { getAnonymousId } from "@/lib/profile/profile-manager";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: {
    full_name: string;
    age: number;
    gender: string;
    city_name: string;
    city_state: string;
  } | null;
  education: {
    institution_type: string;
    institution_name: string;
    degree_type: string | null;
    college_name_raw: string | null;
    college_source: string | null;
    preparation_method: string | null;
  } | null;
  onSave: () => void;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  profile,
  education,
  onSave,
}: EditProfileModalProps) {
  // Form state
  const [fullName, setFullName] = useState("");
  const [cityName, setCityName] = useState("");
  const [cityState, setCityState] = useState("");
  const [institutionName, setInstitutionName] = useState("");

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Initialize form values when modal opens
  useEffect(() => {
    if (isOpen && profile) {
      setFullName(profile.full_name || "");
      setCityName(profile.city_name || "");
      setCityState(profile.city_state || "");
      setInstitutionName(education?.institution_name || "");
      setError(null);
      setSuccess(false);
    }
  }, [isOpen, profile, education]);

  // Handle save
  const handleSave = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const anonymousId = getAnonymousId();
      
      if (!anonymousId) {
        throw new Error("No user identifier found");
      }

      const response = await fetch("/api/profile/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          anonymous_id: anonymousId,
          full_name: fullName.trim() || undefined,
          city_name: cityName.trim() || undefined,
          city_state: cityState.trim() || undefined,
          institution_name: institutionName.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update profile");
      }

      setSuccess(true);
      
      // Close modal and refresh after short delay
      setTimeout(() => {
        onSave();
      }, 1000);
    } catch (err) {
      console.error("Error updating profile:", err);
      setError(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  // Check if any changes were made
  const hasChanges =
    fullName !== profile?.full_name ||
    cityName !== profile?.city_name ||
    cityState !== profile?.city_state ||
    institutionName !== education?.institution_name;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isLoading) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">Edit Profile</h2>
              <button
                onClick={onClose}
                disabled={isLoading}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-green-700 text-sm">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  Profile updated successfully!
                </div>
              )}

              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  maxLength={100}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>

              {/* City */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cityName"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    City
                  </label>
                  <input
                    id="cityName"
                    type="text"
                    value={cityName}
                    onChange={(e) => setCityName(e.target.value)}
                    maxLength={100}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cityState"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    State
                  </label>
                  <input
                    id="cityState"
                    type="text"
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    maxLength={100}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="State"
                  />
                </div>
              </div>

              {/* Institution */}
              <div>
                <label
                  htmlFor="institutionName"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  School / College
                </label>
                <input
                  id="institutionName"
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  maxLength={200}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="Institution name"
                />
              </div>

              {/* Non-editable Fields Notice */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-xs text-slate-500">
                  <strong>Note:</strong> Age ({profile?.age}), Gender (
                  {profile?.gender}), and Exam Type cannot be changed after
                  registration.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-6 border-t border-slate-200 bg-slate-50">
              <button
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isLoading || !hasChanges}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
