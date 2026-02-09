export interface NeetPossibilityExample {
  story: string;
  lesson: string;
  context: '12th' | 'repeater' | 'all';
  category: 'pivot_success' | 'gap_year_strategy' | 'alternative_career' | 'resilience';
}

export const NEET_POSSIBILITY_EXAMPLES: NeetPossibilityExample[] = [
  {
    story: "Consider Dr. Anjali, who didn't clear NEET in her first two attempts. She pivoted to Clinical Psychology. Today, she runs a thriving practice helping students manage exam stress, earning more than many of her MBBS peers and finding deep fulfillment.",
    lesson: "Healing comes in many forms. MBBS is just one path, not the only destination.",
    context: 'all',
    category: 'alternative_career'
  },
  {
    story: "Rahul took a drop year but still fell short by 20 marks. Instead of despairing, he joined a top Biotech program. His understanding of NEET biology gave him an edge, and he's now a lead researcher at a major pharma company.",
    lesson: "Your preparation wasn't wasted. That knowledge is a permanent asset in any life science career.",
    context: 'repeater',
    category: 'pivot_success'
  },
  {
    story: "Sarah realized in 12th that while she loved Biology, she hated hospitals. She switched to Public Health. She now works with the WHO, traveling the world and influencing health policy for millions.",
    lesson: "Sometimes not clearing NEET is life's way of redirecting you to a bigger stage.",
    context: '12th',
    category: 'alternative_career'
  },
  {
    story: "Karthik failed NEET twice. He felt like his life was over. He took a break, learned coding, and built a health-tech app. He's now hiring doctors he once studied with.",
    lesson: "Failure is often just a redirection to a field where you can lead instead of follow.",
    context: 'repeater',
    category: 'resilience'
  },
  {
    story: "Priya missed the government seat cutoff. Instead of paying high private fees, she chose BDS. She specialized in Maxillofacial Surgery and now handles complex trauma cases alongside neurosurgeons.",
    lesson: "Dentistry isn't a 'backup'; it's a parallel highway to surgical excellence.",
    context: 'all',
    category: 'alternative_career'
  }
];
