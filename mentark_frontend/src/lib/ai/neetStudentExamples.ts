/**
 * NEET STUDENT EXAMPLES LIBRARY
 * 
 * Real-life student stories and examples for NEET aspirants (11th, 12th, Repeater).
 * Used to make analytics descriptions more relatable, motivating, and simple.
 * 
 * Tone: Relatable, simple English, motivating outcomes.
 */

export interface NeetStudentExample {
  story: string;
  lesson: string;
  context: '11th' | '12th' | 'repeater' | 'all';
  category: 'success' | 'struggle_to_success' | 'strategy' | 'mindset' | 'mistake_learning';
}

/**
 * Class 11 Examples - Foundation & Early Days
 */
export const NEET_11TH_EXAMPLES: NeetStudentExample[] = [
  {
    story: "I know a student named Rahul who started Class 11 feeling totally lost in Physics. He ignored it for 3 months, thinking he'd catch up later. Big mistake. But then he changed one thing: he stopped trying to solve 50 questions a day and just focused on understanding the *concept* of one chapter a week. Slowly, his fear went away.",
    lesson: "Don't rush. Understanding concepts is more important than solving hundreds of questions blindly.",
    context: '11th',
    category: 'strategy'
  },
  {
    story: "Meet Priya. In Class 11, she used to panic because her friends were solving 'advanced' books while she was still on NCERT. She stuck to her plan though—mastering NCERT line-by-line. Guess what? In the final NEET exam, 90% of Biology questions came directly from where she studied.",
    lesson: "Stick to the basics (NCERT). Don't get distracted by what others are doing.",
    context: '11th',
    category: 'success'
  },
  {
    story: "Arjun wasted his entire 11th grade playing games and hanging out. He thought, 'I have time.' By the end of the year, he had a huge backlog. But he didn't give up. In the summer break before 12th, he studied 6 hours a day just to cover the basics of 11th. It was hard, but he saved his dream.",
    lesson: "It's never too late to start, but starting early makes life much easier.",
    context: '11th',
    category: 'struggle_to_success'
  },
  {
    story: "Sia was great at Biology but hated Physics. She skipped Physics classes. Result? Her mock scores were stuck at 400. Once she accepted that she couldn't become a doctor without Physics, she started giving it just 1 hour a day. That small consistency took her score to 600+.",
    lesson: "You can't skip the subjects you dislike. Consistency beats intensity.",
    context: '11th',
    category: 'mistake_learning'
  }
];

/**
 * Class 12 Examples - Pressure & Board Balance
 */
export const NEET_12TH_EXAMPLES: NeetStudentExample[] = [
  {
    story: "Let's talk about Vikram. He was panicking about Boards vs. NEET. He stopped studying for NEET completely in January to focus on Boards. After Boards, he had lost his flow. The better approach? Keep doing just 20 NEET questions a day even during Board prep. It keeps the engine running.",
    lesson: "Don't stop NEET prep completely for Boards. Keep a light touch.",
    context: '12th',
    category: 'strategy'
  },
  {
    story: "Anjali had a score of 450 in her first mock test of Class 12. She cried for two days. But her mentor told her: 'Marks don't matter now, mistakes do.' She started analyzing every single wrong answer. By the end of the year, her score touched 650.",
    lesson: "Mock scores are just feedback, not your final destiny. Analyze your mistakes.",
    context: '12th',
    category: 'mindset'
  },
  {
    story: "Rohan tried to finish the entire syllabus in one month. He slept 4 hours a day. Within two weeks, he fell sick and lost 10 days. Studying smart with proper rest is actually faster than burning out.",
    lesson: "Your health is your biggest asset. You can't study if you're sick.",
    context: '12th',
    category: 'mistake_learning'
  },
  {
    story: "Sneha focused only on high-weightage chapters when she ran out of time. She didn't try to know everything, but she knew the important stuff 100%. That strategy helped her clear the cutoff comfortably.",
    lesson: "When time is less, focus on high-weightage topics first.",
    context: '12th',
    category: 'success'
  }
];

/**
 * Repeater Examples - Comeback & Resilience
 */
export const NEET_REPEATER_EXAMPLES: NeetStudentExample[] = [
  {
    story: "I remember a student, Amit, who took a drop year. For the first 2 months, he was depressed about his friends going to college. He wasted time. Then he realized: 'This one year can change the next 40 years of my life.' He deleted social media, focused, and got into a Govt Medical College.",
    lesson: "One year of sacrifice is worth a lifetime of pride.",
    context: 'repeater',
    category: 'mindset'
  },
  {
    story: "Kavya was a repeater who scored 500 last year. She thought she knew everything and just needed to 'revise'. Her scores stagnated. Then she started treating herself like a beginner, relearning concepts she thought she knew. Her score jumped to 680.",
    lesson: "Don't let ego stop you from learning basics again. Restart with a fresh mind.",
    context: 'repeater',
    category: 'mistake_learning'
  },
  {
    story: "Raj tried to study from 5 different coaching materials in his drop year. He got confused. Finally, he stuck to just one source and NCERT. He revised that one source 10 times. Simple strategy, big result.",
    lesson: "10 books 1 time < 1 book 10 times. Limit your resources.",
    context: 'repeater',
    category: 'strategy'
  },
  {
    story: "Deepa failed twice. Everyone told her to quit. But she knew her weak point was Physics numericals. She solved 50 numericals every single day for 8 months. That persistence paid off, and she's a doctor today.",
    lesson: "Identify your weakness and attack it relentlessly. Persistence wins.",
    context: 'repeater',
    category: 'success'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantNeetExample(
  context: '11th' | '12th' | 'repeater',
  category?: NeetStudentExample['category']
): NeetStudentExample | null {
  let examples: NeetStudentExample[] = [];
  
  switch(context) {
    case '11th': examples = NEET_11TH_EXAMPLES; break;
    case '12th': examples = NEET_12TH_EXAMPLES; break;
    case 'repeater': examples = NEET_REPEATER_EXAMPLES; break;
    default: examples = [...NEET_11TH_EXAMPLES, ...NEET_12TH_EXAMPLES, ...NEET_REPEATER_EXAMPLES];
  }
  
  // Filter by category if provided
  let filtered = category 
    ? examples.filter(e => e.category === category)
    : examples;
  
  // If no match for category, fall back to any example from that context
  if (filtered.length === 0) {
    filtered = examples;
  }
  
  if (filtered.length === 0) return null;
  
  // Return random example
  return filtered[Math.floor(Math.random() * filtered.length)];
}
