"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function JEEDiagnosticInfoPage() {
  const params = useParams();
  const router = useRouter();
  const attempt = params.attempt as string;

  useEffect(() => {
    // Redirect directly to the appropriate diagnostic page
    if (attempt === "11th") {
      router.push("/diagnostic/jee-11th");
    } else if (attempt === "12th") {
      router.push("/diagnostic/jee-12th");
    } else if (attempt === "repeater") {
      router.push("/diagnostic/jee-repeater");
    } else {
      // Fallback to selection page
      router.push("/jee/diagnostic");
    }
  }, [attempt, router]);

  return null; // This page just redirects
}

