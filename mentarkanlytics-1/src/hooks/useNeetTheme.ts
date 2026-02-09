'use client';

import { usePathname } from 'next/navigation';
import { NEET_THEMES, getNeetTheme, NeetThemeConfig } from '@/lib/neet-theme';

export function useNeetTheme(): NeetThemeConfig {
    const pathname = usePathname();
    if (!pathname) return NEET_THEMES.focused;
    return getNeetTheme(pathname);
}
