"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function NEETDiagnosticInfoPage() {
  const params = useParams();
  const router = useRouter();
  const attempt = params.attempt as string;

  useEffect(() => {
    // Redirect directly to the appropriate diagnostic page
    if (attempt === "11th") {
      router.push("/diagnostic/neet-11th");
    } else if (attempt === "12th") {
      router.push("/diagnostic/neet-12th");
    } else if (attempt === "repeater") {
      router.push("/diagnostic/neet-repeater");
    } else {
      // Fallback to selection page
      router.push("/neet/diagnostic");
    }
  }, [attempt, router]);

  return null; // This page just redirects
}

