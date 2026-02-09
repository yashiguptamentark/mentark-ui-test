/**
 * Real-Time Context Inference
 * 
 * Derives academic context from user navigation/button clicks.
 * NEVER asks users for this information - it's automatically inferred.
 */

export interface RealTimeContext {
  exam_type?: "JEE" | "NEET";
  academic_level: "11_12" | "Graduate";
  class?: 11 | 12; // Only for 11th-12th level
  stream?: string; // 'Science', 'Commerce', 'Arts', or engineering stream (cs_it, mechanical, etc.)
  degree_type?: string; // 'Engineering', 'BCom', 'BBA', 'BA', 'Other'
  specialization?: string;
  year?: number; // 1-4 for graduate level
  source_trigger: string; // Which route/button triggered this
  context_metadata?: Record<string, unknown>;
}

/**
 * Infer context from JEE entry point
 */
export function inferContextFromJEE(sourceTrigger: string = "/jee"): RealTimeContext {
  return {
    exam_type: "JEE",
    academic_level: "11_12",
    stream: "Science",
    source_trigger: sourceTrigger,
    context_metadata: {
      exam_category: "engineering_entrance",
    },
  };
}

/**
 * Infer context from NEET entry point
 */
export function inferContextFromNEET(sourceTrigger: string = "/neet"): RealTimeContext {
  return {
    exam_type: "NEET",
    academic_level: "11_12",
    stream: "Science",
    source_trigger: sourceTrigger,
    context_metadata: {
      exam_category: "medical_entrance",
    },
  };
}

/**
 * Infer context from Graduate Analytics entry
 * Uses the existing context collection flow output
 */
export function inferContextFromGraduateAnalytics(
  graduateContext: {
    level: string;
    degree_type: string | null;
    stream: string | null;
    specialization: string | null;
    year: number | null;
  },
  sourceTrigger: string = "/graduate-analytics"
): RealTimeContext {
  // Map graduate context to real-time context
  const academicLevel: "11_12" | "Graduate" = 
    graduateContext.level === "undergraduate" ? "Graduate" : "Graduate";

  const streamMapping: Record<string, string> = {
    cs_it: "cs_it",
    mechanical: "mechanical",
    electrical: "electrical",
    electronics: "ece", // Map 'electronics' to 'ece' for database compatibility
    ece: "ece", // Also handle 'ece' if it comes directly
    bcom: "Commerce",
    bba: "Commerce",
    ba_economics: "Arts",
    // Science streams
    physics: "Science",
    chemistry: "Science",
    mathematics: "Science",
    biology: "Science",
    // Arts streams
    psychology: "Arts",
    english: "Arts",
    political_science: "Arts",
    sociology: "Arts",
    history: "Arts",
    philosophy: "Arts",
    mass_communication: "Arts",
  };

  const degreeTypeMapping: Record<string, string> = {
    engineering: "Engineering",
    commerce: "Commerce",
    management: "Commerce",
    science: "Science",
    arts: "Arts",
  };

  return {
    academic_level: academicLevel,
    stream: graduateContext.stream ? streamMapping[graduateContext.stream] || graduateContext.stream : undefined,
    degree_type: graduateContext.degree_type ? degreeTypeMapping[graduateContext.degree_type] || graduateContext.degree_type : undefined,
    specialization: graduateContext.specialization || undefined,
    year: graduateContext.year || undefined,
    source_trigger: sourceTrigger,
    context_metadata: {
      level: graduateContext.level,
      original_degree_type: graduateContext.degree_type,
      original_stream: graduateContext.stream,
    },
  };
}

/**
 * Infer context from route path
 * Main entry point for context inference
 */
export function inferContextFromRoute(
  pathname: string,
  graduateContext?: {
    level: string;
    degree_type: string | null;
    stream: string | null;
    specialization: string | null;
    year: number | null;
  }
): RealTimeContext | null {
  // JEE routes
  if (pathname.startsWith("/jee") || pathname.startsWith("/diagnostic/jee") || pathname.startsWith("/possibility/jee")) {
    return inferContextFromJEE(pathname);
  }

  // NEET routes
  if (pathname.startsWith("/neet") || pathname.startsWith("/diagnostic/neet") || pathname.startsWith("/possibility/neet")) {
    return inferContextFromNEET(pathname);
  }

  // Graduate Analytics routes
  if (pathname.startsWith("/graduate-analytics")) {
    if (graduateContext) {
      return inferContextFromGraduateAnalytics(graduateContext, pathname);
    }
    // If no graduate context yet, return base graduate context
    return {
      academic_level: "Graduate",
      source_trigger: pathname,
    };
  }

  // Default: cannot infer context
  return null;
}

/**
 * Get class from context (if 11th-12th level)
 */
export function getClassFromContext(context: RealTimeContext): 11 | 12 | undefined {
  if (context.academic_level !== "11_12") return undefined;
  return context.class || undefined; // Can be inferred from other signals if needed
}

