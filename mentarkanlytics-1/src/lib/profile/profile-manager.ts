/**
 * Profile Manager Utilities
 * 
 * Client-side utilities for managing user profiles and context
 */

/**
 * Get or generate anonymous_id (hybrid: cookie + localStorage)
 */
export function getAnonymousId(): string {
  if (typeof window === "undefined") {
    return "";
  }

  // Try cookie first (for server-side access)
  const { getAnonymousId: getCookieAnonymousId, setAnonymousId: setCookieAnonymousId } = require('@/lib/utils/user-storage');
  const cookieId = getCookieAnonymousId();
  if (cookieId) {
    return cookieId;
  }

  // Fallback to localStorage (backward compatibility)
  const stored = localStorage.getItem("mentark_anonymous_id");
  if (stored) {
    // Sync to cookie for future use
    setCookieAnonymousId(stored);
    return stored;
  }

  // Generate new anonymous_id
  const newId = generateAnonymousId();
  setCookieAnonymousId(newId); // Store in both cookie and localStorage
  return newId;
}

/**
 * Generate a random anonymous_id
 */
function generateAnonymousId(): string {
  const chars = "0123456789abcdef";
  let result = "";
  for (let i = 0; i < 32; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

/**
 * Check if user has completed profile
 */
export async function checkProfileExists(anonymousId: string): Promise<{
  hasProfile: boolean;
  userId: string | null;
}> {
  const response = await fetch(`/api/profile/check?anonymous_id=${encodeURIComponent(anonymousId)}`);
  
  if (!response.ok) {
    throw new Error("Failed to check profile");
  }

  return response.json();
}

/**
 * Create user profile
 */
export async function createProfile(data: {
  anonymous_id: string;
  full_name: string;
  age: number; // Numeric age: 17, 18, 19, 20, 21, or 22
  gender: "Male" | "Female" | "Other" | "Prefer not to say";
  city: { name: string; state: string };
  institution: {
    name: string;
    city: string;
    state: string;
    type: "College" | "School" | "JuniorCollege";
    source: "UGC" | "AICTE" | "Library" | "Manual";
    id?: string;
  };
  degree_type?: string;
  college_name?: string; // For Graduate level: college name from autocomplete or manual entry
  college_source?: 'external_dataset' | 'user_entered'; // How college was selected
  preparation_method?: string; // For 11_12 level: JEE/NEET preparation method
}): Promise<{ success: boolean; userId: string }> {
  const response = await fetch("/api/profile/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create profile");
  }

  return response.json();
}

/**
 * Create real-time context
 */
export async function createContext(data: {
  user_id: string;
  context: {
    exam_type?: "JEE" | "NEET";
    academic_level: "11_12" | "Graduate";
    class?: 11 | 12;
    stream?: string;
    degree_type?: string;
    specialization?: string;
    year?: number;
    source_trigger: string;
    context_metadata?: Record<string, unknown>;
  };
}): Promise<{ success: boolean; context_id: string }> {
  const response = await fetch("/api/context/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create context");
  }

  return response.json();
}

