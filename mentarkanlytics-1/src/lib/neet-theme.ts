export type NeetArchetype = 'foundation' | 'focused' | 'returning';

export interface NeetThemeConfig {
    id: NeetArchetype;
    name: string;
    colors: {
        accent: string; // Tailwind class part e.g. 'rose'
        glow: string;
        text: string;
    };
    animation: 'grid-grow' | 'sharp-scan' | 'wave-distort';
}

export const NEET_THEMES: Record<NeetArchetype, NeetThemeConfig> = {
    foundation: {
        id: 'foundation',
        name: 'Foundation',
        colors: {
            accent: 'rose',
            glow: '#f43f5e',
            text: 'text-rose-400'
        },
        animation: 'grid-grow'
    },
    focused: {
        id: 'focused',
        name: 'Focused',
        colors: {
            accent: 'rose',
            glow: '#e11d48',
            text: 'text-rose-400'
        },
        animation: 'sharp-scan'
    },
    returning: {
        id: 'returning',
        name: 'Returning',
        colors: {
            accent: 'rose',
            glow: '#be123c',
            text: 'text-rose-400'
        },
        animation: 'wave-distort'
    }
};

export const getNeetTheme = (pathname: string): NeetThemeConfig => {
    if (pathname.includes('neet-11th') || pathname.includes('neet-11')) return NEET_THEMES.foundation;
    if (pathname.includes('neet-repeater')) return NEET_THEMES.returning;
    return NEET_THEMES.focused; // 12th
};
