# 🎨 UI Migration Blueprint
## From `mentark-frontend-by-abhay` Branch to Master Branch

> **Purpose**: Complete documentation and extraction guide for migrating the UI system screen-by-screen to the master branch.  
> **Status**: Analysis Complete - Ready for Migration  
> **Date**: February 5, 2026

---

## 📋 Table of Contents

1. [Project Structure Analysis](#step-1-project-structure-analysis)
2. [UI Architecture & Design System](#step-2-ui-architecture--design-system)
3. [Reusable UI Components](#step-3-reusable-ui-components)
4. [Navigation Rules](#step-4-navigation-rules)
5. [Home Screen Deep Dive](#step-5-home-screen-deep-dive)
6. [Migration Playbook](#step-6-migration-playbook-for-master-branch)

---

## STEP 1: Project Structure Analysis

### Framework & Version

- **Framework**: Next.js 16.1.3 (App Router)
- **React**: 18.2.0
- **TypeScript**: 5.9.3
- **Node**: >=20.9.0 <25.0.0
- **Package Manager**: npm >=9.0.0

### Key Dependencies

```json
{
  "framer-motion": "^12.23.26",      // Animations
  "tailwindcss": "^4",                // Styling
  "lucide-react": "^0.561.0",       // Icons
  "zustand": "^5.0.9",               // State management
  "firebase": "^12.8.0",             // Authentication
  "clsx": "^2.1.1"                   // Conditional classes
}
```

### Navigation System

- **Type**: Next.js App Router (file-based routing)
- **Pattern**: Server Components by default, Client Components with `"use client"`
- **No Router Library**: Uses Next.js built-in `next/navigation` hooks
- **Navigation Hooks**: `useRouter()`, `usePathname()` from `next/navigation`

### Folder Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout (wraps all pages)
│   ├── page.tsx                 # Home page (/)
│   ├── globals.css              # Global styles & design tokens
│   ├── api/                     # API routes
│   ├── legal/                   # Legal pages
│   ├── jee/                     # JEE exam flows
│   ├── neet/                    # NEET exam flows
│   ├── diagnostic/              # Diagnostic test pages
│   ├── possibility/             # Possibility analysis pages
│   └── graduate-analytics/      # Graduate analytics pages
│
├── components/                   # Reusable React components
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx           # Main navigation header
│   │   ├── Footer.tsx           # Footer component
│   │   ├── ClientHeaderWrapper.tsx  # Header wrapper (client-side)
│   │   ├── Backgrounds.tsx      # Animated background components
│   │   ├── TransitionPreloader.tsx    # Page transition loader
│   │   └── ResultsLayout.tsx    # Results page layout
│   │
│   ├── auth/                    # Authentication components
│   │   ├── AuthProvider.tsx     # Auth context provider
│   │   ├── AuthModal.tsx        # Auth modal popup
│   │   └── AuthGuard.tsx        # Route protection
│   │
│   ├── ui/                      # Generic UI components
│   │   ├── FeatureCard.tsx      # Feature showcase card
│   │   ├── StatCard.tsx         # Statistics display card
│   │   ├── TestimonialCard.tsx  # Testimonial card
│   │   ├── ProgressStepper.tsx   # Progress indicator
│   │   └── SmartLoader.tsx      # Loading component
│   │
│   ├── graduate/                # Graduate-specific components
│   ├── graduate-analytics/      # Analytics components
│   ├── career-stimulation/      # Career path components
│   ├── charts/                  # Chart components
│   ├── profile/                 # User profile components
│   └── legal/                   # Legal page components
│
├── hooks/                        # Custom React hooks
│   └── useAuthModal.ts          # Auth modal hook
│
├── store/                        # Zustand state stores
│   ├── authStore.ts              # Authentication state
│   └── modalStore.ts             # Modal/UI state
│
├── lib/                          # Utility libraries
│   ├── firebase/                 # Firebase config
│   ├── utils/                    # Helper functions
│   └── [various domain libs]     # Business logic
│
└── types/                        # TypeScript type definitions
```

### Entry Points

1. **Root Layout**: `src/app/layout.tsx`
   - Wraps entire application
   - Provides `AuthProvider` context
   - Includes `Header`, `Footer`, `TransitionPreloader`
   - Loads global CSS (`globals.css`)

2. **Home Page**: `src/app/page.tsx`
   - Main landing page (`/`)
   - Client component (`"use client"`)
   - Contains all homepage sections

3. **Global Styles**: `src/app/globals.css`
   - CSS variables for design tokens
   - Tailwind CSS imports
   - Custom animations and utilities

---

## STEP 2: UI Architecture & Design System

### Color Palette

#### Primary Colors (Dark Theme - Default)

```css
--color-background: #0f111a;           /* Deep dark blue-black */
--color-foreground: #e2e8f0;           /* Light slate */
--color-surface: #1e293b;              /* Slate 800 */
--color-surface-highlight: #334155;     /* Slate 700 */
--color-border: #334155;                 /* Slate 700 */
```

#### Accent Colors

```css
--color-electric: #818cf8;              /* Soft Indigo - Primary accent */
--color-violet: #a78bfa;                /* Electric Violet - Secondary */
--color-cyan: #22d3ee;                  /* Muted Cyan - Tertiary */
```

#### Semantic Colors

```css
--color-success: #34d399;                /* Emerald green */
--color-warning: #fbbf24;                /* Amber */
--color-error: #f87171;                  /* Rose red */
```

#### Light Theme Variants

Multiple theme classes exist for different contexts:
- `.degree-analytics-theme` - Warm off-white background
- `.academic-theme` - Light academic theme
- `.neet-theme` - Medical-themed light colors

#### Degree-Specific Accents

```css
.degree-engineering { --color-accent: #3b82f6; }    /* Blue-Steel */
.degree-science { --color-accent: #10b981; }        /* Emerald */
.degree-arts { --color-accent: #f59e0b; }           /* Amber */
.degree-commerce { --color-accent: #6366f1; }        /* Indigo */
.degree-pharmacy { --color-accent: #14b8a6; }       /* Medical Teal */
.degree-professional { --color-accent: #8b5cf6; }    /* Violet */
```

### Typography System

#### Font Family

- **Primary Font**: Montserrat (via Google Fonts)
- **CSS Variable**: `--font-montserrat`
- **Mono Font**: Also Montserrat (geometric feel, not true monospace)
- **Fallback**: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`

#### Font Sizes (Responsive)

```css
h1: clamp(1.75rem, 3vw, 2.5rem);      /* ~28px - 40px */
h2: clamp(1.5rem, 2.5vw, 2rem);       /* ~24px - 32px */
h3: clamp(1.25rem, 2vw, 1.75rem);     /* ~20px - 28px */
p: 1rem;                               /* 16px base */
```

#### Font Weights

- **Headings**: 700 (bold)
- **Body**: 400-500 (normal-medium)
- **Buttons**: 700 (bold)
- **Labels**: 500-700 (medium-bold)

#### Letter Spacing

- **Headings**: -0.025em (tight)
- **Uppercase Text**: 0.2em - 0.3em (wide tracking)
- **Body**: Normal

#### Line Heights

- **Headings**: 1.2 (tight)
- **Body**: 1.6 (relaxed)
- **Academic Theme**: 1.8 (very relaxed)

### Spacing System

Uses Tailwind CSS spacing scale (4px base unit):

- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **base**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

Common patterns:
- Section padding: `py-10 px-6` (40px vertical, 24px horizontal)
- Card padding: `p-8` or `p-10` (32px or 40px)
- Gap between elements: `gap-4`, `gap-6`, `gap-8` (16px, 24px, 32px)

### Border Radius Rules

```css
/* Small elements */
rounded-lg: 0.5rem (8px)
rounded-xl: 0.75rem (12px)

/* Cards */
rounded-2xl: 1rem (16px)
rounded-3xl: 1.5rem (24px)
rounded-[32px]: 2rem (32px)

/* Pills/Buttons */
rounded-full: 9999px (fully rounded)
```

### Shadows & Elevation

```css
/* Glass panels */
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.36);

/* Cards */
shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)

/* Glow effects */
box-shadow: 0 0 20px rgba(129, 140, 248, 0.2);  /* Electric glow */
box-shadow: 0 0 30px rgba(99, 102, 241, 0.4);   /* Indigo glow */
```

### Light/Dark Theme Handling

- **Default**: Dark theme (applied globally)
- **Light Themes**: Applied via CSS classes on specific pages
  - `.degree-analytics-theme` - Applied to degree analytics pages
  - `.academic-theme` - Applied to academic pages
  - `.neet-theme` - Applied to NEET-specific pages

**Theme Application Pattern**:
```tsx
<div className="degree-analytics-theme">
  {/* Light-themed content */}
</div>
```

### Central Theme Provider

**Location**: `src/app/globals.css`

- Uses CSS Custom Properties (CSS Variables)
- Defined in `:root` for global dark theme
- Theme classes override variables for light themes
- Tailwind CSS v4 `@theme inline` directive for design tokens

**No JavaScript Theme Provider**: Themes are CSS-based, not React Context-based.

---

## STEP 3: Reusable UI Components

### Layout Components

#### 1. Header (`src/components/layout/Header.tsx`)

**Purpose**: Main navigation header with logo, menu, and auth buttons

**Props**:
```typescript
{
  theme?: "light" | "dark";        // Default: "dark"
  variant?: "transparent" | "solid";  // Default: "transparent"
}
```

**Features**:
- Responsive navigation pill (desktop)
- Mobile menu (not implemented in current version)
- Auth buttons (Login/Get Started or Dashboard)
- Scroll-to-section functionality
- Theme-aware styling

**Required for Home**: ✅ **YES** - Critical

**Styling Source**: Inline Tailwind classes + CSS variables

---

#### 2. Footer (`src/components/layout/Footer.tsx`)

**Purpose**: Site footer with links, social media, newsletter

**Props**: None (uses router internally)

**Features**:
- 4-column grid layout
- Quick links (scroll to sections)
- Legal links
- Social media icons
- Newsletter signup
- SecurityGrid background

**Required for Home**: ✅ **YES** - Critical

**Styling Source**: Tailwind classes + CSS variables

---

#### 3. ClientHeaderWrapper (`src/components/layout/ClientHeaderWrapper.tsx`)

**Purpose**: Wrapper that determines header theme based on pathname

**Logic**:
- Homepage (`/`) → Dark theme
- All other pages → Light theme

**Required for Home**: ✅ **YES** - Used in root layout

---

#### 4. Backgrounds (`src/components/layout/Backgrounds.tsx`)

**Purpose**: Animated background components for visual effects

**Available Backgrounds**:
- `CyberGrid` - Grid pattern with radial mask
- `HoloWaves` - Animated SVG waves
- `DigitalRain` - Vertical scanning lines
- `ReactorCore` - Pulsing radial gradients
- `VoidNoise` - SVG noise texture
- `DataStream` - Animated data streams
- `Constellation` - Rotating circles
- `ParticleField` - Floating particles
- `NeuralGrid` - Dot pattern grid
- `DNAHelix` - Animated helix pattern
- `AnimatedCircuitBoard` - Circuit board pattern
- `SecurityGrid` - Security-themed grid
- `LightCyberGrid` - Light theme grid
- `QuantumFog` - Fog effect
- `NanoParticles` - Small particles
- `AcademicGrid` - Academic-themed grid
- `StaticGeometry` - Static shapes
- `SoftDrift` - Soft gradient drift
- `MinimalAnalytics` - Minimal lines
- `ForwardFlow` - Flowing lines
- `OrganicWaveBackground` - Organic waves

**Usage Pattern**:
```tsx
<section>
  <CyberGrid />
  <DNAHelix />
  {/* Content */}
</section>
```

**Required for Home**: ✅ **YES** - Multiple backgrounds used

**Styling Source**: Tailwind + Framer Motion animations

---

#### 5. TransitionPreloader (`src/components/layout/TransitionPreloader.tsx`)

**Purpose**: Full-screen loading animation during page transitions

**State Management**: Uses `useModalStore().isPageTransitioning`

**Features**:
- Animated logo/sparkles icon
- Gradient background blur
- Scanning line effect
- "Mapping Your Potential Trajectory" text

**Required for Home**: ✅ **YES** - Used in root layout

---

### Authentication Components

#### 6. AuthModal (`src/components/auth/AuthModal.tsx`)

**Purpose**: Modal popup for user authentication

**Props**:
```typescript
{
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialView?: "main" | "email-login" | "email-signup" | "phone-otp" | "verify-otp" | "verify-email";
}
```

**Features**:
- Email/password login & signup
- Google OAuth
- Phone OTP (India +91)
- Email verification
- Multiple view states
- Futuristic UI with backgrounds

**Required for Home**: ✅ **YES** - Used for auth CTAs

---

#### 7. AuthProvider (`src/components/auth/AuthProvider.tsx`)

**Purpose**: Firebase auth context provider

**Required for Home**: ✅ **YES** - Wraps entire app in layout

---

### UI Components

#### 8. FeatureCard (`src/components/ui/FeatureCard.tsx`)

**Purpose**: Reusable card for showcasing features

**Props**:
```typescript
{
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;        // Tailwind gradient classes
  delay?: number;          // Animation delay
  children?: ReactNode;
}
```

**Features**:
- Gradient icon background
- Hover animations (lift + scale)
- Framer Motion animations
- Glassmorphism effects

**Required for Home**: ⚠️ **OPTIONAL** - Not currently used on homepage, but available

---

#### 9. StatCard (`src/components/ui/StatCard.tsx`)

**Purpose**: Display statistics with icon

**Props**:
```typescript
{
  icon: LucideIcon;
  value: string;
  label: string;
  gradient: string;
  delay?: number;
}
```

**Required for Home**: ❌ **NO** - Not used on homepage

---

### Component Dependencies Summary

**Critical for Home Screen**:
1. ✅ Header
2. ✅ Footer
3. ✅ ClientHeaderWrapper
4. ✅ Backgrounds (multiple)
5. ✅ TransitionPreloader
6. ✅ AuthModal
7. ✅ AuthProvider

**Optional/Not Used**:
- FeatureCard (available but not used)
- StatCard (not used)
- TestimonialCard (not used)

---

## STEP 4: Navigation Rules

### Navigation Structure

**Type**: Next.js App Router (file-based routing)

**No Global Router Config**: Routes are defined by file structure in `src/app/`

### Screen Registration Pattern

**Home Screen**: `src/app/page.tsx` → Route: `/`

**Other Routes**:
- `/exam-selection` → `src/app/exam-selection/page.tsx`
- `/jee` → `src/app/jee/page.tsx`
- `/graduate-analytics` → `src/app/graduate-analytics/page.tsx`
- `/legal/*` → `src/app/legal/*/page.tsx`

### Route Naming Conventions

- **Kebab-case** for multi-word routes: `exam-selection`, `graduate-analytics`
- **Nested routes** via folders: `jee/diagnostic/[attempt]/info`
- **Dynamic routes** via `[param]` folders

### How Home Screen is Wired

1. **Root Layout** (`src/app/layout.tsx`):
   - Wraps all pages including home
   - Provides `AuthProvider`
   - Includes `ClientHeaderWrapper` (which renders `Header`)
   - Includes `Footer`
   - Includes `TransitionPreloader`

2. **Home Page** (`src/app/page.tsx`):
   - Standalone client component
   - Uses `useRouter()` for navigation
   - Uses `scrollToSection()` for anchor links
   - No special registration needed

### Navigation Hooks Used

```typescript
import { useRouter, usePathname } from "next/navigation";

const router = useRouter();
const pathname = usePathname();
```

### Scroll-to-Section Pattern

```typescript
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};
```

### Protected Navigation Pattern

```typescript
const handleProtectedNavigation = (destination: string, ctaType: string) => {
  trackEvent('homepage_cta_clicked', { cta_type: ctaType, destination });
  requireAuth(destination);  // Opens auth modal if not authenticated
};
```

---

## STEP 5: Home Screen Deep Dive

### File Path

**Location**: `src/app/page.tsx`  
**Type**: Client Component (`"use client"`)  
**Lines**: ~726 lines

### Layout Structure (Top-to-Bottom)

1. **Root Container**
   - `min-h-screen bg-[var(--color-background)]`
   - Dark theme background

2. **Hero Section** (Lines 98-179)
   - Full viewport height (`min-h-screen`)
   - Backgrounds: `CyberGrid`, `DNAHelix`, `ReactorCore`
   - Animated "System Operational" badge
   - Main headline: "CLARITY BEFORE COMMITMENT"
   - Subheadline: "BEFORE COMMITMENT"
   - CTA buttons: "INITIATE SEQUENCE" + "HOW IT WORKS"
   - Decorative data tapes (bottom-left)

3. **Transition Section** (Lines 182-219)
   - "Everyone Reaches This Moment"
   - Backgrounds: `HoloWaves`, `VoidNoise`
   - HUD elements (decorative)

4. **Metrics Section** (Lines 222-291)
   - "The Cost of Guessing"
   - Background: `ParticleField`
   - 2x2 grid of metric cards (TIME, MONEY, CONFIDENCE, CAREER)
   - Glass panel cards with hover effects

5. **Features Section** (Lines 294-349)
   - "Pattern Recognition"
   - Background: `DataStream`
   - 3-column grid of feature cards
   - 6 features: Cognitive Processing, Stress Response, etc.

6. **Category Selection** (Lines 352-436)
   - "Select Protocol"
   - Background: `Constellation`
   - 2 cards: JEE & NEET, Degree & Career
   - Navigation buttons to `/exam-selection` and `/graduate-analytics`

7. **Pathways Section** (Lines 439-458)
   - "Visualized Pathways. Not Opinions."
   - Background: `NeuralGrid`
   - Tag list: Engineering, Applied Sciences, etc.

8. **Timeline Preview** (Lines 461-498)
   - "Temporal Preview"
   - Vertical timeline with 3 milestones
   - T+1 Year, T+3 Years, T+5 Years

9. **Trust Protocol** (Lines 501-549)
   - "Why Users Trust Mentark"
   - Background: `NeuralGrid`
   - 2-column: "We Don't" vs "We Show"

10. **How It Works** (Lines 552-585)
    - "Processing Pipeline"
    - Background: `DigitalRain`
    - 5-step horizontal timeline

11. **Pricing Section** (Lines 588-654)
    - "Acquire Access"
    - Background: `ReactorCore`
    - 2 pricing cards: JEE/NEET (₹199), Graduate (₹299)

12. **Latest Insights** (Lines 657-699)
    - "Latest Insights & Guides"
    - Backgrounds: `SecurityGrid`, `NeuralGrid`
    - 3-column blog post cards
    - "VIEW ALL ARTICLES" button

13. **Belief CTA** (Lines 702-722)
    - Quote section with CTA
    - Glass panel with neon border
    - "START YOUR JOURNEY" button

### Components Used

#### Local Components (Defined in page.tsx)
- None (all inline JSX)

#### Shared Components
- `CyberGrid`, `DNAHelix`, `ReactorCore` (from `@/components/layout/Backgrounds`)
- `HoloWaves`, `VoidNoise` (from `@/components/layout/Backgrounds`)
- `ParticleField` (from `@/components/layout/Backgrounds`)
- `DataStream` (from `@/components/layout/Backgrounds`)
- `Constellation` (from `@/components/layout/Backgrounds`)
- `NeuralGrid` (from `@/components/layout/Backgrounds`)
- `DigitalRain` (from `@/components/layout/Backgrounds`)
- `SecurityGrid` (from `@/components/layout/Backgrounds`)

#### Icons (from `lucide-react`)
- `ArrowRight`, `CheckCircle`, `ChevronRight`, `Menu`, `X`, `Play`, `PlayCircle`
- `Brain`, `Target`, `Activity`, `Clock`, `DollarSign`, `Zap`, `Briefcase`
- `Shield`, `Radio`, `Sparkles`, `Twitter`, `Linkedin`, `Facebook`, `Mail`
- `Eye`, `XCircle`, `BookOpen`, `Layers`, `Cpu`, `Quote`, `Check`

### Styles Applied

#### Section-Level Styles
- `py-10 px-6` - Standard section padding
- `max-w-7xl mx-auto` - Content container width
- `relative` - For absolute-positioned backgrounds
- `overflow-hidden` - Clip background effects

#### Card Styles
- `glass-panel` - Glassmorphism utility class
- `rounded-2xl` or `rounded-3xl` - Card corners
- `border border-white/10` - Subtle borders
- `backdrop-blur-md` or `backdrop-blur-2xl` - Blur effects

#### Animation Styles
- Framer Motion `motion.div` components
- `whileHover`, `whileInView` - Interaction animations
- `variants` - Reusable animation sets
- Custom CSS animations: `animate-pulse-slow`, `animate-scanline`

### Data Sources

**All Static/Mock Data**:
- No API calls on homepage
- Hardcoded feature lists
- Hardcoded pricing information
- Hardcoded blog post data
- No dynamic content loading

### State Management

**Local State** (useState):
- `isMobileMenuOpen` - Mobile menu toggle (not fully implemented)

**Global State** (Zustand):
- `useAuthStore()` - Authentication state
- `useModalStore()` - Modal/transition state
- `useAuthModal()` - Auth modal hook

**No Redux**: Uses Zustand for state management

### Home Screen UI Migration Checklist

#### Files Required

**Core Files**:
- ✅ `src/app/page.tsx` - Home page component
- ✅ `src/app/layout.tsx` - Root layout (already exists, may need updates)
- ✅ `src/app/globals.css` - Global styles (already exists, may need updates)

**Component Files**:
- ✅ `src/components/layout/Header.tsx`
- ✅ `src/components/layout/Footer.tsx`
- ✅ `src/components/layout/ClientHeaderWrapper.tsx`
- ✅ `src/components/layout/Backgrounds.tsx`
- ✅ `src/components/layout/TransitionPreloader.tsx`
- ✅ `src/components/auth/AuthModal.tsx`
- ✅ `src/components/auth/AuthProvider.tsx`
- ✅ `src/components/auth/AuthGuard.tsx` (if needed for protected routes)

**Store Files**:
- ✅ `src/store/authStore.ts`
- ✅ `src/store/modalStore.ts`

**Hook Files**:
- ✅ `src/hooks/useAuthModal.ts`

**Library Files**:
- ✅ `src/lib/firebase/index.ts` (Firebase config)
- ✅ `src/lib/firebase/config.ts`

#### Components Required

**Layout Components**:
1. Header (with theme support)
2. Footer
3. ClientHeaderWrapper
4. Backgrounds (all 20+ background components)
5. TransitionPreloader

**Auth Components**:
1. AuthModal
2. AuthProvider

**No UI Components Needed**: FeatureCard, StatCard not used on homepage

#### Styles Required

**Global Styles** (`globals.css`):
- ✅ CSS variables (all color tokens)
- ✅ Typography system
- ✅ Spacing utilities
- ✅ Animation keyframes
- ✅ Utility classes (`glass-panel`, `text-glow`, etc.)
- ✅ Custom scrollbar styles

**Component Styles**:
- All styles are inline Tailwind classes
- No separate CSS files needed

#### Assets Required

**Icons**:
- ✅ `lucide-react` package (already in dependencies)
- No custom icon files

**Images**:
- ❌ No images used on homepage (pure CSS/animations)

**Fonts**:
- ✅ Montserrat (loaded via Google Fonts in layout.tsx)

#### Navigation Changes Required

**In Master Branch**:
1. Ensure `src/app/page.tsx` exists and is the home route
2. Update `src/app/layout.tsx` to include:
   - `ClientHeaderWrapper` (or `Header` directly)
   - `Footer`
   - `TransitionPreloader`
   - `AuthProvider`
3. Ensure routing structure matches:
   - `/exam-selection` route exists
   - `/graduate-analytics` route exists
   - `/blog` route exists (for blog link)

**No Router Config Changes**: Next.js App Router handles routing automatically

#### Dependencies Required

**Must Install** (if not in master):
```json
{
  "framer-motion": "^12.23.26",
  "lucide-react": "^0.561.0",
  "zustand": "^5.0.9",
  "firebase": "^12.8.0",
  "clsx": "^2.1.1"
}
```

**Already Required** (Next.js):
- `next`: "^16.1.3"
- `react`: "^18.2.0"
- `react-dom`: "^18.2.0"

---

## STEP 6: Migration Playbook for Master Branch

### General Migration Strategy

**Approach**: Screen-by-screen migration, starting with Home screen  
**Principle**: Copy UI system as-is, adapt only for master branch compatibility  
**Testing**: Test each screen after migration before moving to next

---

### Step-by-Step Migration Guide

#### Phase 1: Pre-Migration Setup

1. **Verify Master Branch State**
   ```bash
   git checkout master
   git pull origin master
   ```

2. **Check Existing Structure**
   - Verify `src/app/` directory exists
   - Check if `src/components/` exists
   - Review current `package.json` dependencies

3. **Create Backup Branch**
   ```bash
   git checkout -b ui-migration-home-backup
   git checkout master
   ```

#### Phase 2: Copy Core Files

**Rule**: Copy files that don't exist in master, merge files that do exist

1. **Copy Global Styles**
   ```bash
   # From frontend branch
   cp src/app/globals.css [to master]/src/app/globals.css
   ```
   - **Action**: Merge CSS variables if master has existing styles
   - **Don't Overwrite**: Keep master's existing utilities if they conflict
   - **Add**: All CSS variables, animations, utilities from frontend branch

2. **Copy Component Files**
   ```bash
   # Copy entire component directories
   cp -r src/components/layout [to master]/src/components/
   cp -r src/components/auth [to master]/src/components/
   cp -r src/components/ui [to master]/src/components/
   ```
   - **Action**: Copy if doesn't exist, merge if exists
   - **Check**: Ensure no naming conflicts with master components

3. **Copy Store Files**
   ```bash
   cp -r src/store [to master]/src/
   cp -r src/hooks [to master]/src/
   ```

4. **Copy Library Files** (if needed)
   ```bash
   cp -r src/lib/firebase [to master]/src/lib/  # Only if Firebase setup needed
   ```

#### Phase 3: Update Root Layout

**File**: `src/app/layout.tsx`

**Changes Required**:
1. Import new components:
   ```tsx
   import { AuthProvider } from "@/components/auth";
   import { TransitionPreloader } from "@/components/layout/TransitionPreloader";
   import Header from "@/components/layout/Header";
   import { Footer } from "@/components/layout/Footer";
   import { ClientHeaderWrapper } from "@/components/layout/ClientHeaderWrapper";
   ```

2. Wrap children with providers:
   ```tsx
   <AuthProvider>
     <TransitionPreloader />
     <ClientHeaderWrapper />
     {children}
     <Footer />
   </AuthProvider>
   ```

3. **Preserve Master's Existing**:
   - Keep master's metadata
   - Keep master's font loading if different
   - Merge script tags if master has custom scripts

#### Phase 4: Copy Home Page

**File**: `src/app/page.tsx`

**Action**: 
- **If master has existing home page**: Rename to `page-backup.tsx` first
- Copy entire `page.tsx` from frontend branch
- **Verify Imports**: Update import paths if master uses different structure

**Critical Checks**:
- ✅ All imports resolve correctly
- ✅ `@/` path alias works (check `tsconfig.json`)
- ✅ All components exist
- ✅ All hooks exist
- ✅ All stores exist

#### Phase 5: Install Dependencies

**Check `package.json`**:
```bash
npm install framer-motion@^12.23.26
npm install lucide-react@^0.561.0
npm install zustand@^5.0.9
npm install firebase@^12.8.0
npm install clsx@^2.1.1
```

**Verify Versions**: Use exact versions from frontend branch if possible

#### Phase 6: Configuration Updates

1. **TypeScript Config** (`tsconfig.json`)
   - Ensure `@/*` path alias points to `./src/*`
   - Verify `paths` configuration matches frontend branch

2. **Tailwind Config** (if exists)
   - Frontend branch uses Tailwind v4 with `@theme inline`
   - Master may use v3 - **Adapt accordingly**
   - If master uses v3, convert CSS variables to Tailwind config

3. **Environment Variables**
   - Copy Firebase config from frontend branch (if needed)
   - Update `.env.local` with Firebase keys

#### Phase 7: Testing & Validation

**Visual Testing**:
1. Start dev server: `npm run dev`
2. Navigate to `/`
3. Verify:
   - ✅ Page loads without errors
   - ✅ Header displays correctly
   - ✅ Footer displays correctly
   - ✅ All sections render
   - ✅ Animations work
   - ✅ Backgrounds render
   - ✅ Buttons are clickable
   - ✅ Navigation works

**Functional Testing**:
1. ✅ Click "INITIATE SEQUENCE" - scrolls to section
2. ✅ Click "HOW IT WORKS" - scrolls to section
3. ✅ Click "JEE & NEET" card - navigates to `/exam-selection`
4. ✅ Click "Degree & Career" card - navigates to `/graduate-analytics`
5. ✅ Click "LOGIN" - opens auth modal
6. ✅ Click "GET STARTED" - opens auth modal
7. ✅ Scroll through all sections - verify animations trigger

**Browser Testing**:
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile viewport (responsive)

**Error Checking**:
```bash
npm run build  # Check for build errors
npm run lint   # Check for linting errors
```

#### Phase 8: Fix Compatibility Issues

**Common Issues & Solutions**:

1. **Import Path Errors**
   - **Issue**: `@/components/...` not resolving
   - **Fix**: Update `tsconfig.json` paths, restart TS server

2. **CSS Variable Errors**
   - **Issue**: `var(--color-electric)` not found
   - **Fix**: Ensure `globals.css` is imported in `layout.tsx`

3. **Firebase Errors**
   - **Issue**: Firebase not initialized
   - **Fix**: Check Firebase config, ensure env variables set

4. **Animation Errors**
   - **Issue**: Framer Motion not working
   - **Fix**: Verify `framer-motion` installed, check version compatibility

5. **Zustand Store Errors**
   - **Issue**: Store not found
   - **Fix**: Verify store files copied, check import paths

#### Phase 9: Cleanup & Documentation

1. **Remove Backup Files** (after verification):
   ```bash
   rm src/app/page-backup.tsx  # If created
   ```

2. **Update Documentation**:
   - Document any adaptations made
   - Note any master-specific changes
   - Update component usage docs

3. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat: migrate home screen UI from frontend branch"
   ```

---

### What Files to Copy

#### ✅ Copy These Files

**Components**:
- `src/components/layout/*` - All layout components
- `src/components/auth/*` - All auth components
- `src/components/ui/*` - All UI components (even if not used)

**Stores**:
- `src/store/*` - All Zustand stores

**Hooks**:
- `src/hooks/*` - All custom hooks

**Styles**:
- `src/app/globals.css` - Merge with master's globals.css

**Pages**:
- `src/app/page.tsx` - Home page (backup master's first)

#### ❌ Don't Copy These Files

**API Routes**:
- `src/app/api/*` - Keep master's API routes

**Business Logic**:
- `src/lib/*` - Only copy Firebase config if needed, keep master's business logic

**Other Pages**:
- Don't copy other pages yet (migrate one at a time)

**Config Files**:
- `package.json` - Merge dependencies, don't overwrite
- `tsconfig.json` - Merge paths, don't overwrite
- `.env*` - Keep master's env files, add Firebase vars if needed

---

### What Needs to be Adapted

#### 1. Import Paths

**Check**: Master may use different import patterns
- Frontend: `@/components/layout/Header`
- Master: May use `../components/layout/Header` or different alias

**Action**: Update imports to match master's pattern OR update master's tsconfig

#### 2. CSS Framework Version

**Check**: Master may use Tailwind v3, frontend uses v4

**Action**: 
- If master uses v3: Convert `@theme inline` to `tailwind.config.js`
- If master uses v4: No changes needed

#### 3. State Management

**Check**: Master may use different state management

**Action**: 
- If master uses Redux: Keep Zustand stores separate, don't conflict
- If master uses Context: May need to adapt or keep both

#### 4. Firebase Setup

**Check**: Master may have different Firebase config

**Action**: 
- Merge Firebase configs if both exist
- Ensure env variables match

#### 5. Routing Structure

**Check**: Master may have different route structure

**Action**: 
- Ensure routes referenced in home page exist in master:
  - `/exam-selection`
  - `/graduate-analytics`
  - `/blog`
- Create placeholder routes if they don't exist

---

### How to Avoid Breaking Master Branch Styles

#### 1. Namespace CSS Variables

**If Master Has Conflicting Variables**:
```css
/* Instead of overriding, namespace */
:root {
  --mentark-color-electric: #818cf8;  /* Add prefix */
}
```

**Better Approach**: Merge variables, use master's if they serve same purpose

#### 2. Use CSS Modules for Component Styles

**If Master Uses CSS Modules**:
- Keep Tailwind classes in components
- Don't create conflicting CSS modules
- Use BEM naming if master uses it

#### 3. Preserve Master's Utility Classes

**If Master Has Custom Utilities**:
- Don't overwrite them
- Add new utilities with different names if needed
- Document conflicts

#### 4. Test Master's Existing Pages

**After Migration**:
- ✅ Test master's existing pages still work
- ✅ Check for style conflicts
- ✅ Verify no broken imports

---

### Naming Conventions to Follow

#### Components

**Pattern**: PascalCase
- ✅ `Header.tsx`
- ✅ `FeatureCard.tsx`
- ❌ `header.tsx` (don't use)

#### Files

**Pattern**: Match master's convention
- If master uses `kebab-case`: Use `feature-card.tsx`
- If master uses `PascalCase`: Use `FeatureCard.tsx`
- **Check master first**, then match

#### CSS Classes

**Pattern**: Tailwind utility classes (preferred)
- ✅ `bg-[var(--color-background)]`
- ✅ `text-white`
- ❌ Custom class names (unless master uses them)

#### CSS Variables

**Pattern**: `--color-*` or `--mentark-*` (if namespacing)
- ✅ `--color-electric`
- ✅ `--color-background`
- ❌ `--electric-color` (inconsistent)

---

### Dependency Requirements

#### Required Packages

```json
{
  "dependencies": {
    "framer-motion": "^12.23.26",
    "lucide-react": "^0.561.0",
    "zustand": "^5.0.9",
    "firebase": "^12.8.0",
    "clsx": "^2.1.1"
  }
}
```

#### Version Compatibility

**Check Master's Versions**:
- If master has older React: May need to update
- If master has older Next.js: May need to update
- **Test compatibility** before migrating

#### Peer Dependencies

**Ensure These Exist**:
- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `next`: ^16.1.3

---

### Migration Checklist Template

Use this checklist for each screen migration:

```
[ ] Phase 1: Pre-Migration Setup
  [ ] Verify master branch state
  [ ] Check existing structure
  [ ] Create backup branch

[ ] Phase 2: Copy Core Files
  [ ] Copy global styles (merge)
  [ ] Copy component files
  [ ] Copy store files
  [ ] Copy hook files

[ ] Phase 3: Update Root Layout
  [ ] Add imports
  [ ] Wrap with providers
  [ ] Preserve master's existing

[ ] Phase 4: Copy Page File
  [ ] Backup master's page
  [ ] Copy new page
  [ ] Verify imports

[ ] Phase 5: Install Dependencies
  [ ] Install framer-motion
  [ ] Install lucide-react
  [ ] Install zustand
  [ ] Install firebase
  [ ] Install clsx

[ ] Phase 6: Configuration Updates
  [ ] Update tsconfig.json
  [ ] Update Tailwind config (if needed)
  [ ] Update environment variables

[ ] Phase 7: Testing & Validation
  [ ] Visual testing
  [ ] Functional testing
  [ ] Browser testing
  [ ] Error checking

[ ] Phase 8: Fix Compatibility Issues
  [ ] Fix import errors
  [ ] Fix CSS errors
  [ ] Fix Firebase errors
  [ ] Fix animation errors

[ ] Phase 9: Cleanup & Documentation
  [ ] Remove backup files
  [ ] Update documentation
  [ ] Commit changes
```

---

## 🎯 Summary

### Key Takeaways

1. **Framework**: Next.js 16 App Router with React 18
2. **Styling**: Tailwind CSS v4 with CSS variables
3. **Animations**: Framer Motion
4. **State**: Zustand stores
5. **Auth**: Firebase
6. **Icons**: Lucide React

### Migration Priority

1. **Home Screen** (This Document) - Start here
2. **Exam Selection Page** - Next
3. **Graduate Analytics Page** - After exam selection
4. **Other Pages** - One at a time

### Critical Files for Home Migration

1. `src/app/page.tsx` - Home page
2. `src/app/globals.css` - Styles
3. `src/components/layout/*` - Layout components
4. `src/components/auth/*` - Auth components
5. `src/store/*` - State stores

### Success Criteria

✅ Home page renders identically to frontend branch  
✅ All animations work  
✅ Navigation functions correctly  
✅ Auth modal opens and works  
✅ No console errors  
✅ Master's existing pages still work  
✅ Build succeeds without errors  

---

**End of UI Migration Blueprint**
