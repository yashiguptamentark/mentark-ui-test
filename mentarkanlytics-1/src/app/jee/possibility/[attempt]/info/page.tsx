"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function JEEPossibilityInfoPage() {
  const params = useParams();
  const router = useRouter();
  const attempt = params.attempt as string;

  useEffect(() => {
    // Profile is already collected by ProfileGate on /jee page
    // Just redirect directly to the appropriate possibility page
    if (attempt === "12th") {
      router.push("/possibility/jee-12th");
    } else if (attempt === "repeater") {
      router.push("/possibility/jee-repeater");
    } else {
      // For "first-time", redirect to 12th (as 12th is for first-time takers)
      router.push("/possibility/jee-12th");
    }
  }, [attempt, router]);

  return null; // This page just redirects
}




