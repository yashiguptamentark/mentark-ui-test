"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

// ============================================================================
// TYPES
// ============================================================================

export type ExamType = "jee" | "neet";

interface ThemeConfig {
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  surface: string;
  text: string;
  border: string;
  badge: string;
  badgeText: string;
  iconBg: string;
}

const themes: Record<ExamType, ThemeConfig> = {
  jee: {
    primary: "bg-blue-700",
    primaryHover: "hover:bg-blue-800",
    secondary: "bg-blue-100",
    accent: "text-blue-700",
    surface: "bg-blue-50",
    text: "text-blue-900",
    border: "border-blue-200",
    badge: "bg-blue-100",
    badgeText: "text-blue-800",
    iconBg: "bg-blue-700",
  },
  neet: {
    primary: "bg-rose-700",
    primaryHover: "hover:bg-rose-800",
    secondary: "bg-rose-100",
    accent: "text-rose-700",
    surface: "bg-rose-50",
    text: "text-rose-900",
    border: "border-rose-200",
    badge: "bg-rose-100",
    badgeText: "text-rose-800",
    iconBg: "bg-rose-700",
  },
};

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

// ============================================================================
// PAGE WRAPPER
// ============================================================================

interface ExamPageWrapperProps {
  exam: ExamType;
  children: ReactNode;
}

export function ExamPageWrapper({ exam, children }: ExamPageWrapperProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {children}
    </div>
  );
}

// ============================================================================
// HEADER
// ============================================================================

interface ExamHeaderProps {
  exam: ExamType;
  backPath: string;
  backLabel?: string;
  rightContent?: ReactNode;
}

export function ExamHeader({ exam, backPath, backLabel = "Back", rightContent }: ExamHeaderProps) {
  const router = useRouter();
  const theme = themes[exam];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`sticky top-0 z-50 bg-white border-b-2 ${theme.border} shadow-sm`}
    >
      <nav className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push(backPath)}
            className={`flex items-center gap-2 ${theme.accent} hover:opacity-80 transition-opacity font-medium`}
          >
            <ArrowLeft className="h-5 w-5" />
            <span>{backLabel}</span>
          </button>
          {rightContent}
        </div>
      </nav>
    </motion.header>
  );
}

// ============================================================================
// BADGE
// ============================================================================

interface ExamBadgeProps {
  exam: ExamType;
  label: string;
  icon?: ReactNode;
}

export function ExamBadge({ exam, label, icon }: ExamBadgeProps) {
  const theme = themes[exam];

  return (
    <div className={`inline-flex items-center gap-2 rounded-full ${theme.badge} px-4 py-2 text-sm font-bold border-2 ${theme.border}`}>
      {icon || <Sparkles className={`h-4 w-4 ${theme.badgeText}`} />}
      <span className={theme.badgeText}>{label}</span>
    </div>
  );
}

// ============================================================================
// TITLE
// ============================================================================

interface ExamTitleProps {
  exam: ExamType;
  title: string;
  subtitle?: string;
}

export function ExamTitle({ exam, title, subtitle }: ExamTitleProps) {
  const theme = themes[exam];

  return (
    <div className="text-center">
      <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 ${theme.text}`}>
        {title}
      </h1>
      {subtitle && (
        <p className="max-w-2xl mx-auto text-lg text-slate-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ============================================================================
// CARD
// ============================================================================

interface ExamCardProps {
  exam: ExamType;
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
  ctaText?: string;
}

export function ExamCard({ exam, title, description, icon, onClick, ctaText = "Explore" }: ExamCardProps) {
  const theme = themes[exam];

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative cursor-pointer"
    >
      <div className={`relative h-full bg-white rounded-2xl shadow-lg border-2 ${theme.border} hover:border-slate-300 transition-all duration-300 overflow-hidden`}>
        {/* Content */}
        <div className="relative p-8 h-full flex flex-col">
          {/* Icon Box - Solid Color */}
          <div className={`w-16 h-16 rounded-xl ${theme.iconBg} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          
          {/* Title */}
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            {title}
          </h2>
          
          {/* Description */}
          <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
            {description}
          </p>
          
          {/* CTA */}
          <div className={`flex items-center gap-2 text-sm font-bold ${theme.accent} group-hover:gap-3 transition-all`}>
            <span>{ctaText}</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
        
        {/* Hover highlight - solid color, no gradient */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${theme.primary} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </div>
    </motion.div>
  );
}

// ============================================================================
// BUTTON
// ============================================================================

interface ExamButtonProps {
  exam: ExamType;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

export function ExamButton({ 
  exam, 
  children, 
  onClick, 
  variant = "primary", 
  size = "md",
  className = "",
  disabled = false,
  type = "button"
}: ExamButtonProps) {
  const theme = themes[exam];

  const sizeClasses = {
    sm: "py-2 px-4 text-sm",
    md: "py-3 px-6 text-base",
    lg: "py-4 px-8 text-lg",
  };

  const variantClasses = {
    primary: `${theme.primary} ${theme.primaryHover} text-white font-bold shadow-lg hover:shadow-xl`,
    secondary: `${theme.secondary} hover:opacity-80 ${theme.badgeText} font-semibold`,
    ghost: `${theme.accent} hover:${theme.surface} font-semibold`,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// ============================================================================
// ICON BOX
// ============================================================================

interface ExamIconBoxProps {
  exam: ExamType;
  icon: ReactNode;
  size?: "sm" | "md" | "lg";
}

export function ExamIconBox({ exam, icon, size = "md" }: ExamIconBoxProps) {
  const theme = themes[exam];

  const sizeClasses = {
    sm: "w-10 h-10 rounded-lg",
    md: "w-14 h-14 rounded-xl",
    lg: "w-20 h-20 rounded-2xl",
  };

  return (
    <div className={`${sizeClasses[size]} ${theme.iconBg} flex items-center justify-center text-white shadow-md`}>
      {icon}
    </div>
  );
}

// ============================================================================
// STAT BOX
// ============================================================================

interface ExamStatBoxProps {
  exam: ExamType;
  value: string | number;
  label: string;
  icon?: ReactNode;
}

export function ExamStatBox({ exam, value, label, icon }: ExamStatBoxProps) {
  const theme = themes[exam];

  return (
    <div className={`p-4 rounded-xl ${theme.surface} border-2 ${theme.border}`}>
      <div className="flex items-center gap-3">
        {icon && (
          <div className={`w-10 h-10 rounded-lg ${theme.iconBg} flex items-center justify-center text-white text-sm`}>
            {icon}
          </div>
        )}
        <div>
          <div className={`text-2xl font-bold ${theme.text}`}>{value}</div>
          <div className="text-sm text-slate-600">{label}</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION HEADER
// ============================================================================

interface ExamSectionHeaderProps {
  exam: ExamType;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export function ExamSectionHeader({ exam, title, subtitle, icon }: ExamSectionHeaderProps) {
  const theme = themes[exam];

  return (
    <div className="flex items-center gap-4 mb-6">
      {icon && (
        <ExamIconBox exam={exam} icon={icon} size="md" />
      )}
      <div>
        <h2 className={`text-xl font-bold ${theme.text}`}>{title}</h2>
        {subtitle && <p className="text-slate-600 text-sm">{subtitle}</p>}
      </div>
    </div>
  );
}

// ============================================================================
// PROGRESS BAR
// ============================================================================

interface ExamProgressProps {
  exam: ExamType;
  current: number;
  total: number;
  label?: string;
}

export function ExamProgress({ exam, current, total, label }: ExamProgressProps) {
  const theme = themes[exam];
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="font-semibold text-slate-700">{label}</span>
          <span className={`font-bold ${theme.badgeText}`}>{current} of {total}</span>
        </div>
      )}
      <div className={`h-3 bg-slate-200 rounded-full overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full ${theme.primary} rounded-full`}
        />
      </div>
    </div>
  );
}

// ============================================================================
// HELPER
// ============================================================================

export function getExamTheme(exam: ExamType) {
  return themes[exam];
}
