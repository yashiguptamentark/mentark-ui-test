export interface JeePossibilityExample {
  story: string;
  lesson: string;
  context: '12th' | 'repeater' | 'all';
  category: 'tier2_success' | 'pivot_to_tech' | 'skill_over_college' | 'resilience';
}

export const JEE_POSSIBILITY_EXAMPLES: JeePossibilityExample[] = [
  {
    story: "Satya Nadella didn't go to an IIT. He studied at Manipal Institute of Technology. Today, he leads Microsoft. Your college tag is just an entry pass; your skills define your trajectory.",
    lesson: "College brand matters for the first job. Skills matter for the rest of your life.",
    context: 'all',
    category: 'tier2_success'
  },
  {
    story: "Consider Rohan, who failed to clear JEE Advanced. He joined a local engineering college but spent 4 years mastering competitive coding on CodeChef. He cracked a Google off-campus placement with a ₹40L package, outearning many IITians.",
    lesson: "In tech, your GitHub profile speaks louder than your college ID card.",
    context: 'repeater',
    category: 'skill_over_college'
  },
  {
    story: "Anjali realized in 12th that Physics wasn't her strength, but logic was. She chose a BCA instead of forcing Engineering. She now leads a Data Science team at a Fintech unicorn.",
    lesson: "Engineering isn't the only route to a tech career. Data and Logic are universal.",
    context: '12th',
    category: 'pivot_to_tech'
  },
  {
    story: "Vikram took a drop, improved his rank but still missed CS at NITs. He took Mechanical at a Tier-2 college but learnt AI/ML on weekends. He now builds autonomous robots for a defense startup.",
    lesson: "Your branch doesn't limit your career. Interdisciplinary skills are the future.",
    context: 'repeater',
    category: 'resilience'
  },
  {
    story: "Sundar Pichai studied Metallurgy at IIT Kharagpur, not CS. He pivoted to management and product. Your starting point is not your final destination.",
    lesson: "Career paths are non-linear. Adaptability is the highest value skill.",
    context: 'all',
    category: 'tier2_success'
  }
];
