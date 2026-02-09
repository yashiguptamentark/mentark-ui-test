"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Calendar, Users, MapPin, Building2, Loader2, GraduationCap } from "lucide-react";
import clsx from "clsx";
import SearchableCityDropdown from "./SearchableCityDropdown";

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UserProfileData) => Promise<void>;
  academicLevel?: "11_12" | "Graduate"; // Used to determine institution type
}

export interface UserProfileData {
  full_name: string;
  age: number; // Numeric age: 17, 18, 19, 20, 21, or 22
  gender: "Male" | "Female" | "Other" | "Prefer not to say";
  city: { name: string; state: string };
  institution: {
    name: string;
    city: string;
    state: string;
    type: "School" | "JuniorCollege" | "College";
    source: "Manual";
  };
  degree_type?: string; // Only for graduate level
  preparationMethod?: string; // Only for 11_12 level (JEE/NEET)
  college_name?: string; // Only for graduate level: college name from autocomplete or manual entry
  college_source?: 'external_dataset' | 'user_entered'; // How college was selected
}

const AGES: number[] = [17, 18, 19, 20, 21, 22];

const GENDERS: Array<{ value: UserProfileData["gender"]; label: string }> = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const PREPARATION_METHODS = [
  { id: "coaching", label: "Coaching (Physical)", icon: "🏢" },
  { id: "online", label: "Online Coaching", icon: "💻" },
  { id: "self-study", label: "Self Study", icon: "📚" },
  { id: "other", label: "Other", icon: "➕" },
];

export default function UserProfileModal({
  isOpen,
  onClose,
  onSubmit,
  academicLevel = "Graduate",
}: UserProfileModalProps) {
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState<UserProfileData["gender"] | "">("");
  const [city, setCity] = useState<{ name: string; state: string } | undefined>();
  const [institutionName, setInstitutionName] = useState("");
  const [preparationMethod, setPreparationMethod] = useState("");
  const [otherMethod, setOtherMethod] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [collegeSource, setCollegeSource] = useState<'external_dataset' | 'user_entered' | "">("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // For 11_12 level, user can choose School or JuniorCollege
  // For Graduate level, it's College
  const [institutionType, setInstitutionType] = useState<"School" | "JuniorCollege" | "College">(
    academicLevel === "11_12" ? "School" : "College"
  );

  // Removed college search functions - using simple text input instead

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!age || age < 17 || age > 22) newErrors.age = "Please select your age";
    if (!gender) newErrors.gender = "Please select your gender";
    if (!city) newErrors.city = "Please select your city";
    if (!institutionName.trim()) newErrors.institution = `Please enter your ${institutionType === "School" ? "school" : institutionType === "JuniorCollege" ? "junior college" : "college"} name`;
    // Only require preparationMethod for 11_12 level (JEE/NEET)
    if (academicLevel === "11_12" && !preparationMethod) {
      newErrors.preparationMethod = "Please select your preparation method";
    }
    // Only require college_name for Graduate level
    if (academicLevel === "Graduate" && !collegeName.trim()) {
      newErrors.collegeName = "Please enter or select your college name";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        full_name: fullName.trim(),
        age: age as number,
        gender: gender as UserProfileData["gender"],
        city: city!,
        institution: {
          name: institutionName.trim(),
          city: city!.name,
          state: city!.state,
          type: institutionType,
          source: "Manual",
        },
        // degree_type is not asked in form - it comes from context
        preparationMethod: academicLevel === "11_12" 
          ? (preparationMethod === "other" ? otherMethod.trim() : preparationMethod)
          : undefined,
        // College fields only for Graduate level
        college_name: academicLevel === "Graduate" && collegeName.trim()
          ? collegeName.trim()
          : undefined,
        college_source: academicLevel === "Graduate" && collegeName.trim() && collegeSource
          ? collegeSource as 'external_dataset' | 'user_entered'
          : undefined,
      });
      // Reset form on success
      setFullName("");
      setAge("");
      setGender("");
      setCity(undefined);
      setInstitutionName("");
      setPreparationMethod("");
      setOtherMethod("");
      setCollegeName("");
      setCollegeSource("");
      setErrors({});
    } catch (error) {
      console.error("Error submitting profile:", error);
      setErrors({ submit: "Failed to save profile. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Complete Your Profile</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    This information helps us personalize your experience
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  disabled={isSubmitting}
                >
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Full Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <User className="h-4 w-4" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({ ...errors, fullName: "" });
                    }}
                    placeholder="Enter your full name"
                    className={clsx(
                      "w-full px-4 py-3 rounded-xl border-2 transition-all",
                      "focus:outline-none focus:ring-2 focus:ring-blue-500",
                      errors.fullName
                        ? "border-red-300 focus:border-red-500"
                        : "border-slate-200 focus:border-blue-500"
                    )}
                    disabled={isSubmitting}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                  )}
                </div>

                {/* Age */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Calendar className="h-4 w-4" />
                    Age
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {AGES.map((ageValue) => {
                      const isSelected = age === ageValue;
                      return (
                        <button
                          key={ageValue}
                          type="button"
                          onClick={() => {
                            setAge(ageValue);
                            if (errors.age) setErrors({ ...errors, age: "" });
                          }}
                          disabled={isSubmitting}
                          className={clsx(
                            "px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium",
                            isSelected
                              ? "border-blue-500 bg-blue-50 text-blue-900"
                              : "border-slate-200 hover:border-slate-300 text-slate-700",
                            isSubmitting && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          {ageValue}
                        </button>
                      );
                    })}
                  </div>
                  {errors.age && (
                    <p className="mt-1 text-sm text-red-600">{errors.age}</p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Users className="h-4 w-4" />
                    Gender
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {GENDERS.map((g) => {
                      const isSelected = gender === g.value;
                      return (
                        <button
                          key={g.value}
                          type="button"
                          onClick={() => {
                            setGender(g.value);
                            if (errors.gender) setErrors({ ...errors, gender: "" });
                          }}
                          disabled={isSubmitting}
                          className={clsx(
                            "px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium",
                            isSelected
                              ? "border-blue-500 bg-blue-50 text-blue-900"
                              : "border-slate-200 hover:border-slate-300 text-slate-700",
                            isSubmitting && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.gender && (
                    <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <MapPin className="h-4 w-4" />
                    City
                  </label>
                  <SearchableCityDropdown
                    value={city}
                    onChange={(newCity) => {
                      setCity(newCity);
                      if (errors.city) setErrors({ ...errors, city: "" });
                      // Institution name is independent of city now
                    }}
                    error={errors.city}
                    disabled={isSubmitting}
                  />
                </div>

                {/* Institution */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Building2 className="h-4 w-4" />
                    {academicLevel === "11_12" ? "School / Junior College" : "College / University"}
                  </label>
                  {academicLevel === "11_12" && (
                    <div className="mb-3 flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setInstitutionType("School");
                          setInstitutionName(""); // Reset when type changes
                          if (errors.institution) setErrors({ ...errors, institution: "" });
                        }}
                        disabled={isSubmitting}
                        className={clsx(
                          "px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all",
                          institutionType === "School"
                            ? "border-blue-500 bg-blue-50 text-blue-900"
                            : "border-slate-200 hover:border-slate-300 text-slate-700",
                          isSubmitting && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        School
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setInstitutionType("JuniorCollege");
                          setInstitutionName(""); // Reset when type changes
                          if (errors.institution) setErrors({ ...errors, institution: "" });
                        }}
                        disabled={isSubmitting}
                        className={clsx(
                          "px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all",
                          institutionType === "JuniorCollege"
                            ? "border-blue-500 bg-blue-50 text-blue-900"
                            : "border-slate-200 hover:border-slate-300 text-slate-700",
                          isSubmitting && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        Junior College
                      </button>
                    </div>
                  )}
                  <input
                    type="text"
                    value={institutionName}
                    onChange={(e) => {
                      setInstitutionName(e.target.value);
                      if (errors.institution) setErrors({ ...errors, institution: "" });
                    }}
                    placeholder={`Enter your ${institutionType === "School" ? "school" : institutionType === "JuniorCollege" ? "junior college" : "college"} name`}
                    className={clsx(
                      "w-full px-4 py-3 rounded-xl border-2 transition-all",
                      "focus:outline-none focus:ring-2 focus:ring-blue-500",
                      errors.institution
                        ? "border-red-300 focus:border-red-500"
                        : "border-slate-200 focus:border-blue-500",
                      isSubmitting && "opacity-50 cursor-not-allowed"
                    )}
                    disabled={isSubmitting}
                  />
                  {errors.institution && (
                    <p className="mt-1 text-sm text-red-600">{errors.institution}</p>
                  )}
                </div>

                {/* College Name - Only for Graduate level */}
                {academicLevel === "Graduate" && (
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                      <GraduationCap className="h-4 w-4" />
                      College Name
                    </label>
                    <input
                      type="text"
                      value={collegeName}
                      onChange={(e) => {
                        setCollegeName(e.target.value);
                        setCollegeSource('user_entered');
                        if (errors.collegeName) {
                          setErrors({ ...errors, collegeName: "" });
                        }
                      }}
                      placeholder="Enter your college name"
                      className={clsx(
                        "w-full px-4 py-3 rounded-xl border-2 transition-all",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500",
                        errors.collegeName
                          ? "border-red-300 focus:border-red-500"
                          : "border-slate-200 focus:border-blue-500",
                        isSubmitting && "opacity-50 cursor-not-allowed"
                      )}
                      disabled={isSubmitting}
                    />
                    {errors.collegeName && (
                      <p className="mt-1 text-sm text-red-600">{errors.collegeName}</p>
                    )}
                  </div>
                )}

                {/* Preparation Method - Only for 11_12 level (JEE/NEET) */}
                {academicLevel === "11_12" && (
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                      <GraduationCap className="h-4 w-4" />
                      How are you preparing?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {PREPARATION_METHODS.map((method) => {
                        const isSelected = preparationMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => {
                              setPreparationMethod(method.id);
                              if (errors.preparationMethod) setErrors({ ...errors, preparationMethod: "" });
                            }}
                            disabled={isSubmitting}
                            className={clsx(
                              "p-4 rounded-xl border-2 transition-all text-left",
                              isSelected
                                ? "border-blue-500 bg-blue-50"
                                : "border-slate-200 hover:border-slate-300",
                              isSubmitting && "opacity-50 cursor-not-allowed"
                            )}
                          >
                            <div className="text-2xl mb-2">{method.icon}</div>
                            <div className="text-sm font-medium text-slate-700">{method.label}</div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.preparationMethod && (
                      <p className="mt-1 text-sm text-red-600">{errors.preparationMethod}</p>
                    )}

                    {/* Other Method Input */}
                    {preparationMethod === "other" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-4"
                      >
                        <input
                          type="text"
                          value={otherMethod}
                          onChange={(e) => setOtherMethod(e.target.value)}
                          placeholder="Please specify"
                          className={clsx(
                            "w-full px-4 py-3 rounded-xl border-2 border-slate-200",
                            "focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500/20",
                            isSubmitting && "opacity-50 cursor-not-allowed"
                          )}
                          disabled={isSubmitting}
                        />
                      </motion.div>
                    )}
                  </div>
                )}

                {/* Submit Error */}
                {errors.submit && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{errors.submit}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={clsx(
                      "flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold",
                      "hover:bg-blue-700 transition-colors",
                      "flex items-center justify-center gap-2",
                      isSubmitting && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      "Save & Continue"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

