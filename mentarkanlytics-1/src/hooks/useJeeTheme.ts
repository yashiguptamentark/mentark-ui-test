'use client';

import { usePathname } from 'next/navigation';
import { JEE_THEMES, getJeeTheme, JeeThemeConfig } from '@/lib/jee-theme';

export function useJeeTheme(): JeeThemeConfig {
    const pathname = usePathname();

    // Safety check for null pathname (e.g. during build or server render context if called incorrectly)
    if (!pathname) return JEE_THEMES.commander;

    return getJeeTheme(pathname);
}
