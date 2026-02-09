"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Calendar, Users, MapPin, Building2, Loader2, GraduationCap, Laptop, BookOpen, Plus } from "lucide-react";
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!age || age < 17 || age > 22) newErrors.age = "Please select your age";
    if (!gender) newErrors.gender = "Please select your gender";
    if (!city) newErrors.city = "Please select your city";
    if (!institutionName.trim()) newErrors.institution = `Please enter your ${institutionType === "School" ? "school" : institutionType === "JuniorCollege" ? "junior college" : "college"} name`;

    if (academicLevel === "11_12" && !preparationMethod) {
      newErrors.preparationMethod = "Please select your preparation method";
    }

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
        preparationMethod: academicLevel === "11_12"
          ? (preparationMethod === "other" ? otherMethod.trim() : preparationMethod)
          : undefined,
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col pointer-events-auto border border-gray-100"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-5 flex items-center justify-between z-10 shrink-0">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Complete Your Profile</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    This information helps us personalize your experience
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
                  disabled={isSubmitting}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form - Scrollable Content with Custom Scrollbar */}
              <div className="overflow-y-auto p-8 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Full Name */}
                  <div className="col-span-1">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                      <User className="h-4 w-4 text-gray-400" />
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
                        "w-full px-4 py-3 rounded-xl border transition-all text-gray-900 placeholder:text-gray-400",
                        "bg-gray-50/50 hover:bg-white focus:bg-white",
                        "focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900",
                        errors.fullName
                          ? "border-red-300 focus:border-red-500"
                          : "border-gray-200"
                      )}
                      disabled={isSubmitting}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-sm text-red-500">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Age */}
                  <div className="col-span-1">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      Age
                    </label>
                    <div className="grid grid-cols-6 gap-2">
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
                              "px-1 py-2.5 rounded-xl border transition-all text-sm font-medium",
                              isSelected
                                ? "border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-200"
                                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50",
                              isSubmitting && "opacity-50 cursor-not-allowed"
                            )}
                          >
                            {ageValue}
                          </button>
                        );
                      })}
                    </div>
                    {errors.age && (
                      <p className="mt-1.5 text-sm text-red-500">{errors.age}</p>
                    )}
                  </div>

                  {/* Gender */}
                  <div className="col-span-1">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                      <Users className="h-4 w-4 text-gray-400" />
                      Gender
                    </label>
                    <div className="grid grid-cols-2 gap-3">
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
                              "px-3 py-2.5 rounded-xl border transition-all text-sm font-medium",
                              isSelected
                                ? "border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-200"
                                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50",
                              isSubmitting && "opacity-50 cursor-not-allowed"
                            )}
                          >
                            {g.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.gender && (
                      <p className="mt-1.5 text-sm text-red-500">{errors.gender}</p>
                    )}
                  </div>

                  {/* City */}
                  <div className="col-span-1">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      City
                    </label>
                    <SearchableCityDropdown
                      value={city}
                      onChange={(newCity) => {
                        setCity(newCity);
                        if (errors.city) setErrors({ ...errors, city: "" });
                      }}
                      error={errors.city}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Institution */}
                  <div className={clsx("col-span-1", academicLevel === "Graduate" ? "col-span-1" : "col-span-2")}>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                      <Building2 className="h-4 w-4 text-gray-400" />
                      {academicLevel === "11_12" ? "School / Junior College" : "College / University"}
                    </label>
                    {academicLevel === "11_12" && (
                      <div className="mb-4 flex gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setInstitutionType("School");
                            setInstitutionName("");
                            if (errors.institution) setErrors({ ...errors, institution: "" });
                          }}
                          disabled={isSubmitting}
                          className={clsx(
                            "px-5 py-2 rounded-full border text-sm font-medium transition-all",
                            institutionType === "School"
                              ? "border-gray-900 bg-gray-900 text-white shadow-md"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50",
                            isSubmitting && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          School
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setInstitutionType("JuniorCollege");
                            setInstitutionName("");
                            if (errors.institution) setErrors({ ...errors, institution: "" });
                          }}
                          disabled={isSubmitting}
                          className={clsx(
                            "px-5 py-2 rounded-full border text-sm font-medium transition-all",
                            institutionType === "JuniorCollege"
                              ? "border-gray-900 bg-gray-900 text-white shadow-md"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50",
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
                        "w-full px-4 py-3 rounded-xl border transition-all text-gray-900 placeholder:text-gray-400",
                        "bg-gray-50/50 hover:bg-white focus:bg-white",
                        "focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900",
                        errors.institution
                          ? "border-red-300 focus:border-red-500"
                          : "border-gray-200 focus:border-gray-900",
                        isSubmitting && "opacity-50 cursor-not-allowed"
                      )}
                      disabled={isSubmitting}
                    />
                    {errors.institution && (
                      <p className="mt-1.5 text-sm text-red-500">{errors.institution}</p>
                    )}
                  </div>

                  {/* College Name - Only for Graduate level */}
                  {academicLevel === "Graduate" && (
                    <div className="col-span-1">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2.5">
                        <GraduationCap className="h-4 w-4 text-gray-400" />
                        College Name
                      </label>
                      <input
                        type="text"
                        value={collegeName}
                        onChange={(e) => {
                          setCollegeName(e.target.value);
                          setCollegeSource('user_entered');
                          if (errors.collegeName) setErrors({ ...errors, collegeName: "" });
                        }}
                        placeholder="Enter your college name"
                        className={clsx(
                          "w-full px-4 py-3 rounded-xl border transition-all text-gray-900 placeholder:text-gray-400",
                          "bg-gray-50/50 hover:bg-white focus:bg-white",
                          "focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900",
                          errors.collegeName
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-200 focus:border-gray-900",
                          isSubmitting && "opacity-50 cursor-not-allowed"
                        )}
                        disabled={isSubmitting}
                      />
                      {errors.collegeName && (
                        <p className="mt-1.5 text-sm text-red-500">{errors.collegeName}</p>
                      )}
                    </div>
                  )}

                  {/* Preparation Method - Only for 11_12 level (JEE/NEET) */}
                  {academicLevel === "11_12" && (
                    <div className="col-span-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                        <GraduationCap className="h-4 w-4 text-gray-400" />
                        How are you preparing?
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {PREPARATION_METHODS.map((method) => {
                          const isSelected = preparationMethod === method.id;
                          // Choose icon based on method.id, rendering directly here or map above
                          // Using a helper inside map for clarity
                          let Icon = Building2; // Default
                          if (method.id === 'online') Icon = Laptop;
                          if (method.id === 'self-study') Icon = BookOpen;
                          if (method.id === 'other') Icon = Plus;
                          if (method.id === 'coaching') Icon = Building2;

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
                                "p-3 rounded-xl border transition-all text-left flex flex-col items-start gap-2 h-24 justify-between",
                                isSelected
                                  ? "border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-200"
                                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50",
                                isSubmitting && "opacity-50 cursor-not-allowed"
                              )}
                            >
                              <Icon className="h-5 w-5" />
                              <span className="text-xs font-medium leading-tight">{method.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.preparationMethod && (
                        <p className="mt-1.5 text-sm text-red-500">{errors.preparationMethod}</p>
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
                              "w-full px-4 py-3 rounded-xl border transition-all text-gray-900",
                              "bg-gray-50/50 hover:bg-white focus:bg-white",
                              "focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 border-gray-200"
                            )}
                            disabled={isSubmitting}
                          />
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* Submit Error */}
                  {errors.submit && (
                    <div className="col-span-full p-3 bg-red-50 border border-red-100 rounded-xl">
                      <p className="text-sm text-red-600">{errors.submit}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="col-span-full pt-4 border-t border-gray-100 mt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={clsx(
                        "w-full px-6 py-4 bg-gray-900 text-white rounded-xl font-bold tracking-wide",
                        "hover:bg-black transition-all shadow-lg shadow-gray-200 hover:shadow-xl",
                        "flex items-center justify-center gap-2",
                        isSubmitting && "opacity-70 cursor-not-allowed"
                      )}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Saving Profile...</span>
                        </>
                      ) : (
                        "Save & Continue"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

