/**
 * JMC (JOURNALISM & MASS COMMUNICATION) EXAMPLES LIBRARY
 * 
 * Real-life journalism and media stories and examples for JMC students.
 * Used to make analytics descriptions more relatable and engaging.
 * 
 * Tone: Big-brother/sister sharing experiences
 * Format: Short, punchy stories with lessons
 */

export interface JMCExample {
  story: string;
  lesson: string;
  context: 'year1' | 'year2' | 'year3' | 'all';
  category: 'success' | 'learning' | 'pivot' | 'portfolio' | 'skill' | 'networking' | 'freelance';
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2' | 'all';
}

/**
 * Year 1 Examples - Orientation & Discovery
 */
export const JMC_Y1_EXAMPLES: JMCExample[] = [
  {
    story: "I know Priya from Mumbai - she was confused in Year 1 about whether to focus on print or digital. She tried both: wrote 3 articles for the college magazine and created 5 Instagram reels. By the end of Year 1, she realized she loved video storytelling. That clarity came from doing, not thinking.",
    lesson: "Try different media formats in Year 1. You'll discover what you actually enjoy by doing it.",
    context: 'year1',
    category: 'learning',
    location: 'mumbai'
  },
  {
    story: "Remember Rohan? He thought journalism was just writing articles. First semester hit him hard - he failed video production. Reality check: Modern journalism needs multimedia skills. He adjusted, learned basic video editing, and by Year 2, he was creating content for the college YouTube channel.",
    lesson: "Journalism today is multimedia. Don't limit yourself to one format - learn video, audio, and digital skills.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call her Ananya. She was shy in Year 1, struggled with interviews. Then she started doing small interviews with classmates, then professors, then local shopkeepers. By Year 2, she was confident enough to interview a local politician. Practice builds confidence.",
    lesson: "Interview skills come from practice. Start small, build up. Every interview makes you better.",
    context: 'year1',
    category: 'skill',
    location: 'all'
  },
  {
    story: "I've seen students who started a simple blog in Year 1 - just writing about things happening around them. Nothing fancy. But when internship season came, they had a portfolio. One student got an internship just because the editor liked their writing style.",
    lesson: "Start building your portfolio early. Even a simple blog or Instagram account counts as work.",
    context: 'year1',
    category: 'portfolio',
    location: 'all'
  },
  {
    story: "There's a student from Delhi who was overwhelmed by all the media options - print, broadcast, digital, PR, advertising. In Year 1, she did one project in each area. By Year 2, she had clarity: she loved digital storytelling. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different areas, but reflect on what you learn from each.",
    context: 'year1',
    category: 'learning',
    location: 'delhi'
  }
];

/**
 * Year 2 Examples - Portfolio Building & Skill Development
 */
export const JMC_Y2_EXAMPLES: JMCExample[] = [
  {
    story: "I know someone who built a portfolio in Year 2 - 10 articles, 5 videos, 3 photo essays. Nothing fancy, but real work. They got a ₹25K/month internship at a digital media house. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can do, not just what you know.",
    context: 'year2',
    category: 'portfolio',
    location: 'all'
  },
  {
    story: "There's a student from Bangalore who was average academically (60% marks) but got a great internship because of her portfolio - she had covered local events, written for online publications, and created video content. Skills matter more than marks in media.",
    lesson: "Media careers are skill-based. Your portfolio is your resume. Build it with real work.",
    context: 'year2',
    category: 'success',
    location: 'bangalore'
  },
  {
    story: "Let me tell you about someone who focused on video journalism in Year 2 - learned editing, did 3 video projects, built a YouTube channel with 500 subscribers. Now works at a news channel earning ₹35K/month. Specialization beats being a generalist.",
    lesson: "Pick one format, go deep. Specialized skills command higher salaries in media.",
    context: 'year2',
    category: 'skill',
    location: 'all'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 skills superficially - video basics, design basics, writing basics. When internship interviews came, they couldn't demonstrate expertise in anything. Media houses want depth, not breadth.",
    lesson: "Master 3 skills deeply > knowing 10 skills superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student who got their internship through a college senior. How? They engaged with the senior's work, shared their own work for feedback, built a relationship over 6 months. When the senior's media house had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first.",
    context: 'year2',
    category: 'networking',
    location: 'all'
  },
  {
    story: "I know someone who started freelancing in Year 2 - wrote articles for small websites, created social media content for local businesses. Made ₹5K-10K/month. By Year 3, they had a steady client base and were earning ₹20K/month while studying.",
    lesson: "Freelancing in Year 2 builds experience and income. Start small, build relationships.",
    context: 'year2',
    category: 'freelance',
    location: 'all'
  }
];

/**
 * Year 3 Examples - Career Positioning & Job Placement
 */
export const JMC_Y3_EXAMPLES: JMCExample[] = [
  {
    story: "I know someone from a tier-3 college who got a job at a top digital media house. How? Strong portfolio (20+ published pieces), good internship experience, and compelling cover letter about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with portfolio, internships, and a strong story.",
    context: 'year3',
    category: 'success',
    location: 'tier2'
  },
  {
    story: "There's a student who applied to 50 media houses, got rejected from 45, interviewed with 4, got 2 offers. The rejections taught them what media houses want. They refined their portfolio, improved their pitch, and landed a ₹40K/month job.",
    lesson: "Rejection is part of the process. Learn from it, improve, keep applying.",
    context: 'year3',
    category: 'learning',
    location: 'all'
  },
  {
    story: "Let me tell you about someone who specialized in data journalism in Year 3 - learned data visualization, did 3 data-driven stories, built a portfolio around it. Got a job at a major news organization earning ₹50K/month. Specialization pays.",
    lesson: "Specialized skills (data journalism, video production, investigative reporting) command premium salaries.",
    context: 'year3',
    category: 'skill',
    location: 'all'
  },
  {
    story: "I know someone who pivoted from print journalism to digital content creation in Year 3. Realized print was declining, digital was growing. Learned video editing, social media management, got a job at a digital agency. Pivoting is okay - media is evolving.",
    lesson: "Media is changing. Be flexible. If one path isn't working, pivot to another.",
    context: 'year3',
    category: 'pivot',
    location: 'all'
  },
  {
    story: "There's this student who built a personal brand on Instagram in Year 3 - shared their journalism journey, posted their work, engaged with media professionals. When they applied for jobs, employers already knew their work. Personal brand matters.",
    lesson: "Your social media is your portfolio too. Build a personal brand that showcases your work.",
    context: 'year3',
    category: 'portfolio',
    location: 'all'
  },
  {
    story: "I know someone who got a job through LinkedIn - they consistently posted their work, engaged with media professionals' content, built relationships. When a media house posted a job, someone they'd connected with recommended them. LinkedIn works for media careers.",
    lesson: "LinkedIn is powerful for media careers. Post your work, engage with professionals, build relationships.",
    context: 'year3',
    category: 'networking',
    location: 'all'
  }
];

/**
 * Get relevant JMC example
 */
export function getRelevantJMCExample(
  year: 1 | 2 | 3,
  category?: 'success' | 'learning' | 'pivot' | 'portfolio' | 'skill' | 'networking' | 'freelance',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  count: number = 1
): JMCExample | null {
  const yearExamples = year === 1 ? JMC_Y1_EXAMPLES : year === 2 ? JMC_Y2_EXAMPLES : JMC_Y3_EXAMPLES;
  
  // Filter by category and location
  let filtered = yearExamples.filter(example => {
    const categoryMatch = !category || example.category === category;
    const locationMatch = !location || example.location === location || example.location === 'all';
    return categoryMatch && locationMatch;
  });

  if (filtered.length === 0) {
    // Fallback to any example from the year
    filtered = yearExamples;
  }

  if (filtered.length === 0) {
    return null;
  }

  // Return random example
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}

/**
 * Get all JMC examples for a year
 */
export function getJMCExamples(
  year: 1 | 2 | 3,
  category?: 'success' | 'learning' | 'pivot' | 'portfolio' | 'skill' | 'networking' | 'freelance',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  count: number = 5
): JMCExample[] {
  const yearExamples = year === 1 ? JMC_Y1_EXAMPLES : year === 2 ? JMC_Y2_EXAMPLES : JMC_Y3_EXAMPLES;
  
  // Filter by category and location
  let filtered = yearExamples.filter(example => {
    const categoryMatch = !category || example.category === category;
    const locationMatch = !location || example.location === location || example.location === 'all';
    return categoryMatch && locationMatch;
  });

  if (filtered.length === 0) {
    filtered = yearExamples;
  }

  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
