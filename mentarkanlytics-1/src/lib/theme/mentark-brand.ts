/**
 * Mentark Brand Theme Configuration
 * 
 * Design Philosophy:
 * - NO gradients - pure solid premium colors
 * - Thick, bold, confident
 * - Discoverable, not test-like
 * - Engaging, not boring EdTech
 */

// ============================================================================
// CORE BRAND COLORS - Solid, Premium, No Gradients
// ============================================================================

export const brandColors = {
  // Primary Brand
  deepSpace: "#0f172a",      // Primary dark - Deep space navy
  nebula: "#6366f1",         // Primary accent - Rich indigo
  signalFire: "#f97316",     // CTA color - Vibrant orange
  growth: "#10b981",         // Success - Emerald green
  cloud: "#f8fafc",          // Light surface
  
  // JEE Theme - Engineering Precision
  jee: {
    primary: "#1e40af",      // Deep blue - solid, confident
    secondary: "#3b82f6",    // Bright blue
    accent: "#06b6d4",       // Cyan accent
    surface: "#eff6ff",      // Light blue tint
    text: "#1e3a8a",         // Dark blue text
    muted: "#64748b",        // Slate for secondary text
  },
  
  // NEET Theme - Life Sciences Elegance  
  neet: {
    primary: "#be185d",      // Deep rose - medical, precise
    secondary: "#ec4899",    // Pink
    accent: "#f97316",       // Orange accent
    surface: "#fdf2f8",      // Light pink tint
    text: "#9d174d",         // Dark rose text
    muted: "#64748b",        // Slate for secondary text
  },
  
  // Neutral Palette
  neutral: {
    900: "#0f172a",
    800: "#1e293b",
    700: "#334155",
    600: "#475569",
    500: "#64748b",
    400: "#94a3b8",
    300: "#cbd5e1",
    200: "#e2e8f0",
    100: "#f1f5f9",
    50: "#f8fafc",
    white: "#ffffff",
  },
  
  // Signal Colors (for analytics)
  signals: {
    academic: "#3b82f6",     // Blue
    cognitive: "#8b5cf6",    // Purple
    mindset: "#f59e0b",      // Amber
    habits: "#10b981",       // Emerald
    potential: "#ef4444",    // Red
  },
} as const;

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  fonts: {
    heading: "'Space Grotesk', system-ui, sans-serif",
    body: "'Outfit', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  sizes: {
    hero: "clamp(2.5rem, 5vw, 4rem)",
    h1: "clamp(2rem, 4vw, 3rem)",
    h2: "clamp(1.5rem, 3vw, 2rem)",
    h3: "clamp(1.25rem, 2vw, 1.5rem)",
    body: "1rem",
    small: "0.875rem",
    tiny: "0.75rem",
  },
} as const;

// ============================================================================
// COMPONENT STYLES
// ============================================================================

export const components = {
  // Card styles - no gradients, solid colors
  card: {
    base: "bg-white rounded-2xl border-2 shadow-lg transition-all duration-300",
    hover: "hover:shadow-xl hover:border-slate-300 hover:-translate-y-1",
    jee: "border-blue-200 hover:border-blue-400",
    neet: "border-rose-200 hover:border-rose-400",
  },
  
  // Button styles - solid, thick
  button: {
    jee: {
      primary: "bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all",
      secondary: "bg-blue-100 hover:bg-blue-200 text-blue-800 font-semibold py-3 px-6 rounded-xl transition-all",
      ghost: "text-blue-700 hover:bg-blue-50 font-semibold py-2 px-4 rounded-lg transition-all",
    },
    neet: {
      primary: "bg-rose-700 hover:bg-rose-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all",
      secondary: "bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold py-3 px-6 rounded-xl transition-all",
      ghost: "text-rose-700 hover:bg-rose-50 font-semibold py-2 px-4 rounded-lg transition-all",
    },
  },
  
  // Badge styles
  badge: {
    jee: "bg-blue-100 text-blue-800 border border-blue-200",
    neet: "bg-rose-100 text-rose-800 border border-rose-200",
  },
  
  // Icon container
  iconBox: {
    jee: "bg-blue-700 text-white",
    neet: "bg-rose-700 text-white",
  },
} as const;

// ============================================================================
// PAGE BACKGROUNDS - Solid, subtle patterns, no gradients
// ============================================================================

export const backgrounds = {
  jee: {
    page: "bg-slate-50",
    header: "bg-white border-b-2 border-blue-100",
    section: "bg-white",
    highlight: "bg-blue-50",
  },
  neet: {
    page: "bg-slate-50", 
    header: "bg-white border-b-2 border-rose-100",
    section: "bg-white",
    highlight: "bg-rose-50",
  },
} as const;

// ============================================================================
// COPY & MESSAGING
// ============================================================================

export const messaging = {
  jee: {
    tagline: "JEE Preparation",
    cta: {
      start: "Begin Discovery",
      continue: "Continue Journey",
      reveal: "Reveal My Signals",
      explore: "Explore This Path",
    },
    progress: {
      signal: "Signal",
      decoded: "decoded",
      unlocked: "unlocked",
    },
  },
  neet: {
    tagline: "NEET Preparation",
    cta: {
      start: "Begin Discovery",
      continue: "Continue Journey",
      reveal: "Reveal My Signals",
      explore: "Explore This Path",
    },
    progress: {
      signal: "Signal",
      decoded: "decoded",
      unlocked: "unlocked",
    },
  },
} as const;

// ============================================================================
// ANIMATION PRESETS
// ============================================================================

export const animations = {
  stagger: {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
      },
    },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
      },
    },
  },
  hover: {
    lift: { y: -4, transition: { duration: 0.2 } },
    scale: { scale: 1.02, transition: { duration: 0.2 } },
  },
  tap: {
    press: { scale: 0.98 },
  },
} as const;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export type ExamType = "jee" | "neet";

export function getThemeColors(exam: ExamType) {
  return brandColors[exam];
}

export function getThemeClasses(exam: ExamType) {
  return {
    card: `${components.card.base} ${components.card[exam]}`,
    button: components.button[exam],
    badge: components.badge[exam],
    iconBox: components.iconBox[exam],
    bg: backgrounds[exam],
  };
}
