/**
 * Share Utilities
 * 
 * Handles sharing functionality for assessment results
 */

export interface ShareData {
  title: string;
  text: string;
  url: string;
}

/**
 * Share content using the Web Share API if available,
 * otherwise falls back to clipboard
 */
export async function shareContent(data: ShareData): Promise<{ success: boolean; method: "native" | "clipboard" | "failed" }> {
  // Try native share first
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share(data);
      return { success: true, method: "native" };
    } catch (err) {
      // User cancelled or error occurred
      if ((err as Error).name === "AbortError") {
        return { success: false, method: "failed" };
      }
      // Fall through to clipboard
    }
  }

  // Fallback to clipboard
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      const shareText = `${data.title}\n\n${data.text}\n\n${data.url}`;
      await navigator.clipboard.writeText(shareText);
      return { success: true, method: "clipboard" };
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
      return { success: false, method: "failed" };
    }
  }

  return { success: false, method: "failed" };
}

/**
 * Generate share data for diagnostic results
 */
export function generateDiagnosticShareData(
  examType: "jee" | "neet",
  rankPrediction?: string,
  confidenceLevel?: number
): ShareData {
  const examName = examType.toUpperCase();
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  
  let text = `I just completed my ${examName} Diagnostic Assessment on Mentark Analytics!`;
  
  if (rankPrediction) {
    text += ` My predicted rank range is ${rankPrediction}`;
    if (confidenceLevel) {
      text += ` with ${confidenceLevel}% confidence`;
    }
    text += ".";
  }
  
  text += " Try it yourself and discover your potential!";

  return {
    title: `My ${examName} Diagnostic Results | Mentark`,
    text,
    url: `${baseUrl}/${examType}/diagnostic`,
  };
}

/**
 * Generate share data for possibility results
 */
export function generatePossibilityShareData(
  examType: "jee" | "neet",
  topCategory?: string,
  fitScore?: number
): ShareData {
  const examName = examType.toUpperCase();
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  
  let text = `I explored career alternatives beyond ${examName} on Mentark Analytics!`;
  
  if (topCategory) {
    text += ` My top match is "${topCategory}"`;
    if (fitScore) {
      text += ` with a ${fitScore}% fit score`;
    }
    text += ".";
  }
  
  text += " Discover your career possibilities!";

  return {
    title: `My Career Exploration Results | Mentark`,
    text,
    url: `${baseUrl}/${examType}/possibility`,
  };
}

/**
 * Generate share data for profile
 */
export function generateProfileShareData(): ShareData {
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  
  return {
    title: "My Mentark Analytics Profile",
    text: "Check out my assessment journey on Mentark Analytics - personalized career insights and diagnostic assessments for students!",
    url: `${baseUrl}/profile`,
  };
}
