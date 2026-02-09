
export const COURSE_REDIRECT_MAP: Record<string, string> = {
    // Engineering
    "jee-fresher": "/courses/jee/11th",
    "jee-senior": "/courses/jee/12th",
    "jee-dropper": "/courses/jee/repeater",
    "jee-repeater": "/courses/jee/repeater",

    // Medical
    "neet-fresher": "/courses/neet/11th",
    "neet-senior": "/courses/neet/12th",
    "neet-dropper": "/courses/neet/repeater",
    "neet-repeater": "/courses/neet/repeater",

    // Sciences
    "bsc-mathematics": "/courses/science/bsc-mathematics",
    "bsc-computer-science": "/courses/science/bsc-computer-science",
    "bsc-biology": "/courses/science/bsc-biology",

    // Arts
    "ba-psychology": "/courses/arts/ba-psychology",
    "ba-sociology": "/courses/arts/ba-sociology",
    "ba-political-science": "/courses/arts/ba-political-science",
    "ba-mass-communication": "/courses/arts/ba-mass-communication",
    "ba-general": "/courses/arts/ba-general",

    // Commerce & Management
    "bcom": "/courses/commerce/bcom",
    "bba": "/courses/commerce/bba",

    // Specialized
    "bpharm": "/courses/specialized/bpharm",
};

export const getCourseStartUrl = (slug: string) => {
    return COURSE_REDIRECT_MAP[slug] || "/exam-selection";
};
