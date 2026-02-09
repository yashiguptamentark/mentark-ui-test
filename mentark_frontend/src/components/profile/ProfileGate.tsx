"use client";

import { useState, useEffect } from "react";
import UserProfileModal, { type UserProfileData } from "./UserProfileModal";
import { getAnonymousId, createProfile, checkProfileExists } from "@/lib/profile/profile-manager";
import type { GraduateContext } from "@/lib/types/graduate";

interface ProfileGateProps {
  children: React.ReactNode;
  academicLevel?: "11_12" | "Graduate";
  graduateContext?: GraduateContext;
}

export default function ProfileGate({
  children,
  academicLevel = "Graduate",
  graduateContext,
}: ProfileGateProps) {
  const [showProfileModal, setShowProfileModal] = useState(false); // Don't show until checked
  const [isChecking, setIsChecking] = useState(true);

  // Check if user already has a profile
  useEffect(() => {
    const checkExistingProfile = async () => {
      try {
        const anonymousId = getAnonymousId();
        const { hasProfile } = await checkProfileExists(anonymousId);
        
        // Only show modal if profile doesn't exist
        setShowProfileModal(!hasProfile);
      } catch (error) {
        console.error("Error checking profile:", error);
        // If check fails, show modal to be safe (user can fill or skip)
        setShowProfileModal(true);
      } finally {
        setIsChecking(false);
      }
    };

    checkExistingProfile();
  }, []);

  const handleProfileSubmit = async (data: UserProfileData) => {
    try {
      const anonymousId = getAnonymousId();
      
      // Create profile
      const result = await createProfile({
        anonymous_id: anonymousId,
        full_name: data.full_name,
        age: data.age,
        gender: data.gender,
        city: data.city,
        institution: data.institution,
        degree_type: data.degree_type,
        college_name: data.college_name,
        college_source: data.college_source,
      });

      // Store preparationMethod in sessionStorage for 11_12 level (JEE/NEET)
      if (academicLevel === "11_12" && data.preparationMethod) {
        // Store for both JEE and NEET diagnostic paths
        // The actual exam type will be determined by the route
        sessionStorage.setItem("user-preparation-method", data.preparationMethod);
      }

      // Note: Context will be created when quiz actually starts
      // We don't create context here because for Graduate Analytics,
      // the context is built up through multiple screens
      setShowProfileModal(false);
    } catch (error) {
      console.error("Error creating profile:", error);
      throw error; // Re-throw to let modal handle error display
    }
  };

  return (
    <>
      {children}
      <UserProfileModal
        isOpen={showProfileModal}
        onClose={() => {
          setShowProfileModal(false);
        }}
        onSubmit={handleProfileSubmit}
        academicLevel={academicLevel}
      />
    </>
  );
}

