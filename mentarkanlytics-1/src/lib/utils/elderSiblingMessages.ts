/**
 * Elder Brother/Sister AI Tone Messages
 * 
 * Warm, supportive, practical guidance for JEE and NEET students
 * Uses conversational tone while being helpful and realistic
 */

export interface ElderSiblingMessage {
  title: string;
  message: string;
  type: "celebration" | "encouragement" | "action" | "insight";
  tips: string[];
}

// JEE Messages
export function getJEEElderMessage(
  domainScores: Record<string, { score: number; band: string }>,
  studentName: string | null,
  isRepeater: boolean = false
): ElderSiblingMessage {
  const name = studentName ? studentName.split(' ')[0] : null;
  const avgScore = Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / 5;
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;
  const learning = domainScores.engineering_learning_alignment;
  
  // Celebrate strong performers
  if (avgScore >= 70) {
    return {
      title: name ? `${name}, You're Built for This! 💪` : "You're Built for This! 💪",
      message: isRepeater 
        ? "Look, I'm not just saying this to make you feel good – your profile shows real strength. The drop year wasn't a setback – it was time you used to understand yourself better. Your preparation stamina is solid, your technical aptitude is clear. Now let's channel that into results."
        : "I can see you've put in serious work. Your PCM concepts are strong, your problem-solving approach is solid, and you have the mental framework for engineering. This isn't luck – it's the result of your efforts. Now the question is: how do we maximize your potential?",
      type: "celebration",
      tips: [
        "Your foundation is strong – focus on optimizing rather than rebuilding",
        "Challenge yourself with previous year JEE Advanced problems",
        "Trust your preparation but stay consistent with revision",
        isRepeater ? "Your experience gives you an edge – use it wisely" : "Start building stamina for longer study sessions"
      ]
    };
  }
  
  // Support those under pressure
  if (pressure?.band === 'fragile' || pressure?.band === 'strained') {
    return {
      title: name ? `${name}, Let's Talk About the Pressure 💙` : "Let's Talk About the Pressure 💙",
      message: isRepeater
        ? "I can see from your responses that you're carrying a lot right now. The pressure of being a repeater, family expectations, self-doubt – it's all real and valid. But here's what I need you to understand: many successful IITians went through exactly this. Your struggle isn't a sign of weakness."
        : "JEE pressure is intense, and I can see it's affecting you. Here's the truth: almost everyone feels this way. The students who succeed aren't the ones without pressure – they're the ones who learn to manage it. Let's work on that together.",
      type: "encouragement",
      tips: [
        "Take 15 minutes daily for something non-academic that brings you peace",
        "Talk to someone – a friend, family member, or counselor",
        "Remember: your worth is not defined by an exam score",
        "Break study sessions into smaller, manageable chunks"
      ]
    };
  }
  
  // Help with endurance issues
  if (endurance?.band === 'fragile' || endurance?.band === 'strained') {
    return {
      title: name ? `${name}, Let's Build Your Study Stamina 🎯` : "Let's Build Your Study Stamina 🎯",
      message: "Your preparation endurance needs some work – and that's completely fixable. Feeling burnt out is natural, especially with JEE's demands. The key isn't to push harder; it's to study smarter. Small, consistent efforts beat marathon sessions every time.",
      type: "action",
      tips: [
        "Use the Pomodoro technique: 25 min study, 5 min break",
        "Set realistic daily targets rather than overwhelming weekly goals",
        "Prioritize sleep – tired brains don't retain information well",
        "Include physical activity to refresh your mind"
      ]
    };
  }
  
  // General improvement guidance
  return {
    title: name ? `${name}, Here's Your Honest Assessment 📊` : "Here's Your Honest Assessment 📊",
    message: "Let me be real with you – your profile shows both strengths and areas that need work. This isn't about being harsh; it's about giving you a clear picture so we can create a focused improvement plan. Many JEE qualifiers weren't naturally brilliant – they just knew exactly where to focus.",
    type: "insight",
    tips: [
      "Identify your top 2 weak subjects/topics and prioritize them",
      "Don't spread yourself too thin – focused improvement beats scattered effort",
      "Track your progress weekly to see how far you've come",
      learning?.band === 'strong' ? "Your learning aptitude is good – use it to tackle weak areas" : "Practice conceptual understanding, not just problem-solving"
    ]
  };
}

// NEET Messages
export function getNEETElderMessage(
  domainScores: Record<string, { score: number; band: string }>,
  studentName: string | null,
  isRepeater: boolean = false
): ElderSiblingMessage {
  const name = studentName ? studentName.split(' ')[0] : null;
  const avgScore = Object.values(domainScores).reduce((acc, d) => acc + d.score, 0) / 5;
  const endurance = domainScores.preparation_endurance;
  const pressure = domainScores.pressure_identity_load;
  const learning = domainScores.medical_learning_alignment || domainScores.engineering_learning_alignment;
  
  // Celebrate strong performers
  if (avgScore >= 70) {
    return {
      title: name ? `${name}, You Have What It Takes! 🌟` : "You Have What It Takes! 🌟",
      message: isRepeater 
        ? "Your profile shows the resilience and dedication that medical schools look for. Taking a drop year showed maturity – you knew you needed more preparation, and you took that step. Your Biology concepts are strong, your analytical thinking is developing well."
        : "I can see the doctor in you already. Your conceptual understanding in Biology and Chemistry shows real depth. Medical colleges look for exactly this kind of foundational strength. You're building the right habits for a doctor's mindset – analytical, thorough, and dedicated.",
      type: "celebration",
      tips: [
        "Your foundation is solid – now focus on NEET-specific patterns",
        "Practice NCERT thoroughly – it's the NEET Bible",
        "Work on your speed without compromising accuracy",
        isRepeater ? "Use your exam experience to manage time better" : "Start solving previous year questions regularly"
      ]
    };
  }
  
  // Support those under pressure
  if (pressure?.band === 'fragile' || pressure?.band === 'strained') {
    return {
      title: name ? `${name}, Your Well-being Matters Too 💚` : "Your Well-being Matters Too 💚",
      message: isRepeater
        ? "NEET preparation is intense, and I can see it's taking a toll – especially with the added pressure of being a repeater. Remember: you're preparing to be a healer, and that starts with taking care of yourself. Many successful doctors took multiple attempts. What matters is perseverance."
        : "The pressure to crack NEET is real, and I can see it in your responses. Here's what future doctors need to understand: burnout helps no one. Sustainable preparation beats intense cramming. Let's find a pace that works for you.",
      type: "encouragement",
      tips: [
        "Self-care isn't optional – it's essential for medical aspirants",
        "Connect with fellow NEET aspirants who understand your journey",
        "Your worth is not defined by a rank – many paths lead to medicine",
        "Take breaks to prevent burnout – even 10 minutes helps"
      ]
    };
  }
  
  // Help with endurance issues
  if (endurance?.band === 'fragile' || endurance?.band === 'strained') {
    return {
      title: name ? `${name}, Let's Build Sustainable Habits ⚡` : "Let's Build Sustainable Habits ⚡",
      message: "Medical students need to retain massive amounts of information – that requires smart study habits, not just more hours. Your study patterns show room for improvement, and that's exactly what we can work on. Small changes in routine can lead to big improvements in retention.",
      type: "action",
      tips: [
        "Use active recall: test yourself instead of just reading",
        "Create visual mnemonics for Biology – they stick better",
        "Space your revision using the 1-7-30 technique",
        "Study in focused blocks with clear goals for each session"
      ]
    };
  }
  
  // General improvement guidance
  return {
    title: name ? `${name}, Let's Build This Foundation Together 🎯` : "Let's Build This Foundation Together 🎯",
    message: "I want to be honest with you – there are areas that need more attention. But medicine is a marathon, not a sprint. The students who succeed aren't always the smartest at the start – they're the ones who identify weaknesses and work on them systematically. That's exactly what we're going to do.",
    type: "insight",
    tips: [
      "Focus on NCERT first – it covers 90% of NEET Biology",
      "Identify your weakest subject and give it 40% of your time",
      "Practice MCQs daily to build speed and accuracy",
      learning?.band === 'strong' ? "Your learning style suits medical education – leverage it" : "Try different study methods to find what works for you"
    ]
  };
}

// Domain-specific insights for elder sibling tone
export function getDomainElderInsight(
  domainId: string,
  score: number,
  band: string,
  examType: "jee" | "neet"
): { summary: string; advice: string } {
  const isStrong = band === 'strong' || band === 'stable';
  const isWeak = band === 'fragile' || band === 'strained';
  
  const insights: Record<string, { strong: string; weak: string; advice: { strong: string; weak: string } }> = {
    preparation_endurance: {
      strong: "Your stamina for long preparation is impressive. You've built the mental endurance needed for competitive exams.",
      weak: "Your preparation stamina is showing strain. This isn't unusual – many students hit this wall. The key is sustainable routines, not more hours.",
      advice: {
        strong: "Channel this endurance into deeper concept mastery. You have the staying power – use it.",
        weak: "Start with 45-minute focused sessions with proper breaks. Build up gradually."
      }
    },
    engineering_learning_alignment: {
      strong: "You think like an engineer – systematic, logical, curious about how things work. This is exactly what technical education needs.",
      weak: "Your learning pattern doesn't fully align with engineering yet – but that's trainable. Many successful engineers developed this mindset during their studies.",
      advice: {
        strong: "Push yourself with challenging problems. Your aptitude can handle it.",
        weak: "Focus on understanding 'why' before 'how'. Build conceptual foundations first."
      }
    },
    medical_learning_alignment: {
      strong: "You have the memory retention and systematic thinking that medical education demands. This foundation will serve you well.",
      weak: "Medical learning requires specific skills – detailed retention, pattern recognition. These can be developed with the right techniques.",
      advice: {
        strong: "Start building clinical thinking alongside factual knowledge.",
        weak: "Use visual aids and mnemonics to improve retention. Medicine rewards creative memory techniques."
      }
    },
    pressure_identity_load: {
      strong: "You handle pressure well. This emotional stability is rare and valuable during high-stakes preparation.",
      weak: "The pressure is showing in your responses. This is completely valid – the expectations around these exams are intense.",
      advice: {
        strong: "Use this stability to help others. Teaching peers reinforces your own learning.",
        weak: "Separate your identity from exam outcomes. You are more than a score."
      }
    },
    execution_stability: {
      strong: "You follow through on plans consistently. This reliability is often more important than brilliance in competitive exams.",
      weak: "Execution consistency is a challenge. Many smart students struggle here – the gap between planning and doing is real.",
      advice: {
        strong: "Add variety to your routine to prevent plateaus while maintaining consistency.",
        weak: "Start with one non-negotiable daily task. Build consistency before expanding."
      }
    },
    career_technical_orientation: {
      strong: "Your technical curiosity and career clarity are strong. You know where you're headed and why.",
      weak: "Career direction seems unclear or conflicted. This is actually common – many students are still exploring.",
      advice: {
        strong: "Research specific branches/specialties that match your interests.",
        weak: "Don't rush the decision. Prepare well now, and clarity often follows."
      }
    }
  };
  
  const domainInsight = insights[domainId] || {
    strong: "This area shows solid development.",
    weak: "This area has room for growth.",
    advice: { strong: "Keep building on this strength.", weak: "Focus on gradual improvement here." }
  };
  
  return {
    summary: isStrong ? domainInsight.strong : domainInsight.weak,
    advice: isStrong ? domainInsight.advice.strong : domainInsight.advice.weak
  };
}
