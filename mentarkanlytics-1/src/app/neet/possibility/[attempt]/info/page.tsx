"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function NEETPossibilityInfoPage() {
  const params = useParams();
  const router = useRouter();
  const attempt = params.attempt as string;

  useEffect(() => {
    // Profile is already collected by ProfileGate on /neet page
    // Just redirect directly to the appropriate possibility page
    if (attempt === "12th") {
      router.push("/possibility/neet-12th");
    } else if (attempt === "first-time") {
      router.push("/possibility/neet-12th"); // Redirect to 12th (first-time takers)
    } else if (attempt === "repeater") {
      router.push("/possibility/neet-repeater");
    } else {
      // Default fallback
      router.push("/neet/possibility");
    }
  }, [attempt, router]);

  return null; // This page just redirects
}




