"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, MapPin, GraduationCap, ArrowRight, Calendar, Users } from "lucide-react";
import { useRouter } from "next/navigation";

interface UserInfoFormProps {
  examType: "jee" | "neet";
  pathType: "diagnostic" | "possibility";
  attemptType: string;
  onComplete: (info: UserInfo) => void;
  backRoute: string;
  nextRoute: string;
}

export interface UserInfo {
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other" | "Prefer not to say";
  location: string;
  preparationMethod: string;
}

const AGES: number[] = [17, 18, 19, 20, 21, 22];

const GENDERS: Array<{ value: UserInfo["gender"]; label: string }> = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const preparationMethods = [
  { id: "coaching", label: "Coaching (Physical)", icon: "🏢" },
  { id: "online", label: "Online Coaching", icon: "💻" },
  { id: "self-study", label: "Self Study", icon: "📚" },
  { id: "other", label: "Other", icon: "➕" },
];

export default function UserInfoForm({
  examType,
  pathType,
  attemptType,
  onComplete,
  backRoute,
  nextRoute,
}: UserInfoFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState<UserInfo["gender"] | "">("");
  const [location, setLocation] = useState("");
  const [preparationMethod, setPreparationMethod] = useState("");
  const [otherMethod, setOtherMethod] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!age || age < 17 || age > 22) newErrors.age = "Please select your age";
    if (!gender) newErrors.gender = "Please select your gender";
    if (!location.trim()) newErrors.location = "Location is required";
    if (!preparationMethod) newErrors.preparationMethod = "Please select your preparation method";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const info: UserInfo = {
      name: name.trim(),
      age: age as number,
      gender: gender as UserInfo["gender"],
      location: location.trim(),
      preparationMethod: preparationMethod === "other" ? otherMethod.trim() : preparationMethod,
    };

    // Store in sessionStorage
    sessionStorage.setItem(`${examType}-${pathType}-${attemptType}-user-info`, JSON.stringify(info));

    onComplete(info);
    router.push(nextRoute);
  };

  const gradient =
    examType === "jee"
      ? "from-[var(--color-electric)] to-blue-600"
      : "from-[var(--color-rose)] to-pink-600";
  
  const isJEE = examType === "jee";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
      >
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <button
            onClick={() => router.push(backRoute)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back</span>
          </button>
        </nav>
      </motion.header>

      {/* Main Content */}
      <section className="relative isolate overflow-hidden pt-12 pb-32">
        <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_center,white,transparent_70%)]" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl px-6 lg:px-8"
        >
          {/* Header Text */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-4">
              <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                Tell Us About Yourself
              </span>
            </h1>
            
            <p className="text-lg text-slate-600">
              We'll use this information to personalize your experience
            </p>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-200"
          >
            {/* Name Field */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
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
                placeholder="Enter your name"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.name
                    ? "border-red-300 focus:border-red-500"
                    : isJEE
                    ? "border-slate-200 focus:border-[var(--color-electric)] focus:ring-[var(--color-electric)]/20"
                    : "border-slate-200 focus:border-[var(--color-rose)] focus:ring-[var(--color-rose)]/20"
                } focus:outline-none focus:ring-2`}
              />
              {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
            </div>

            {/* Age Field */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                <Calendar className="h-4 w-4" />
                Age
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {AGES.map((ageValue) => {
                  const isSelected = age === ageValue;
                  return (
                    <motion.button
                      key={ageValue}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setAge(ageValue);
                        if (errors.age) setErrors({ ...errors, age: "" });
                      }}
                      className={`px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                        isSelected
                          ? isJEE
                          ? "border-[var(--color-electric)] bg-[var(--color-electric)]/10 text-[var(--color-electric)]"
                          : "border-[var(--color-rose)] bg-[var(--color-rose)]/10 text-[var(--color-rose)]"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      {ageValue}
                    </motion.button>
                  );
                })}
              </div>
              {errors.age && <p className="mt-2 text-sm text-red-600">{errors.age}</p>}
            </div>

            {/* Gender Field */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                <Users className="h-4 w-4" />
                Gender
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {GENDERS.map((g) => {
                  const isSelected = gender === g.value;
                  return (
                    <motion.button
                      key={g.value}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setGender(g.value);
                        if (errors.gender) setErrors({ ...errors, gender: "" });
                      }}
                      className={`px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                        isSelected
                          ? isJEE
                          ? "border-[var(--color-electric)] bg-[var(--color-electric)]/10 text-[var(--color-electric)]"
                          : "border-[var(--color-rose)] bg-[var(--color-rose)]/10 text-[var(--color-rose)]"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      {g.label}
                    </motion.button>
                  );
                })}
              </div>
              {errors.gender && <p className="mt-2 text-sm text-red-600">{errors.gender}</p>}
            </div>

            {/* Location Field */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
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
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.location
                    ? "border-red-300 focus:border-red-500"
                    : isJEE
                    ? "border-slate-200 focus:border-[var(--color-electric)] focus:ring-[var(--color-electric)]/20"
                    : "border-slate-200 focus:border-[var(--color-rose)] focus:ring-[var(--color-rose)]/20"
                } focus:outline-none focus:ring-2`}
              />
              {errors.location && <p className="mt-2 text-sm text-red-600">{errors.location}</p>}
            </div>

            {/* Preparation Method */}
            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                <GraduationCap className="h-4 w-4" />
                How are you preparing?
              </label>
              <div className="grid grid-cols-2 gap-4">
                {preparationMethods.map((method) => (
                  <motion.button
                    key={method.id}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setPreparationMethod(method.id);
                      if (errors.preparationMethod)
                        setErrors({ ...errors, preparationMethod: "" });
                    }}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      preparationMethod === method.id
                        ? isJEE
                        ? "border-[var(--color-electric)] bg-[var(--color-electric)]/5"
                        : "border-[var(--color-rose)] bg-[var(--color-rose)]/5"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-2xl mb-2">{method.icon}</div>
                    <div className="text-sm font-medium text-slate-700">{method.label}</div>
                  </motion.button>
                ))}
              </div>
              {errors.preparationMethod && (
                <p className="mt-2 text-sm text-red-600">{errors.preparationMethod}</p>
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
                    className={`w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:ring-2 ${
                      isJEE
                        ? "focus:border-[var(--color-electric)] focus:ring-[var(--color-electric)]/20"
                        : "focus:border-[var(--color-rose)] focus:ring-[var(--color-rose)]/20"
                    }`}
                  />
                </motion.div>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3`}
            >
              <span>Continue to Questions</span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.form>
        </motion.div>
      </section>
    </div>
  );
}

