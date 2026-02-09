export type JeeArchetype = 'initiate' | 'commander' | 'veteran';

export interface JeeThemeConfig {
    id: JeeArchetype;
    name: string;
    description: string;
    colors: {
        accent: string; // Tailwind class part e.g. 'blue'
        glow: string;   // Hex for shadows
        text: string;   // Tailwind class for text
    };
    animation: 'grid-grow' | 'sharp-scan' | 'wave-distort';
    completionTitle: string;
}

export const JEE_THEMES: Record<JeeArchetype, JeeThemeConfig> = {
    initiate: {
        id: 'initiate',
        name: 'The Initiate',
        description: 'Structure replaces guesswork. Discipline replaces panic.',
        colors: {
            accent: 'blue',
            glow: '#3b82f6', // blue-500
            text: 'text-blue-400'
        },
        animation: 'grid-grow',
        completionTitle: 'Initiate Level Stabilized'
    },
    commander: {
        id: 'commander',
        name: 'The Commander',
        description: 'Leading own performance. High-stakes execution.',
        colors: {
            accent: 'indigo', // Deep Navy feel (using indigo/slate mix in UI)
            glow: '#6366f1',  // indigo-500
            text: 'text-indigo-400'
        },
        animation: 'sharp-scan',
        completionTitle: 'Command Execution Achieved'
    },
    veteran: {
        id: 'veteran',
        name: 'The Veteran',
        description: 'Experienced. Refined. Strategic return.',
        colors: {
            accent: 'violet',
            glow: '#8b5cf6', // violet-500
            text: 'text-violet-400'
        },
        animation: 'wave-distort',
        completionTitle: 'Veteran Stability Reclaimed'
    }
};

export const getJeeTheme = (pathname: string): JeeThemeConfig => {
    if (pathname.includes('jee-11th') || pathname.includes('jee-11')) return JEE_THEMES.initiate;
    if (pathname.includes('jee-repeater')) return JEE_THEMES.veteran;
    // Default to Commander (12th) or if just /jee/diagnostic/jee
    return JEE_THEMES.commander;
};
