"use client";

import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock, Calendar, Share2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { SecurityGrid, NeuralGrid, CyberGrid, DataStream } from "@/components/layout/Backgrounds";

const blogPosts: Record<string, any> = {
  "what-to-do-after-12th-science": {
    title: "What To Do After 12th Science Complete Guide 2024",
    metaDescription: "Confused about what to do after 12th science? Get complete guide to engineering medical commerce and other career options. Make the right decision with real insights.",
    category: "Career Guidance",
    readTime: "8 min read",
    date: "2024-01-15",
    gradient: "from-blue-500 to-cyan-500",
    content: `
# What To Do After 12th Science Your Complete Guide 2024

So you just finished 12th science and now everyone is asking you the same question: "What next?"

Your parents want you to do engineering. Your friends are going for medical. Your teachers say commerce is safe. And you? You're just confused.

Here's the thing. There's no one right answer. But there are right questions you should ask yourself. And that's exactly what we're going to help you figure out today.

This isn't another generic career guide that tells you to "follow your passion." We're going to show you real options real data and real paths that actually exist. So you can make a decision you won't regret later.

## What Are Your Options After 12th Science?

Let's be real. After 12th science you have way more options than people tell you. It's not just engineering or medical. Here's what's actually available:

### Engineering Options

If you're thinking engineering you have branches like:
- Computer Science Engineering (CSE)
- Mechanical Engineering
- Electrical Engineering
- Electronics Engineering
- Civil Engineering
- Chemical Engineering
- And many more

Each branch has different job opportunities different salary ranges and different career paths. The key is finding which one matches how you think and what you actually want to do.

### Medical Options

If medical is your thing you have:
- MBBS (Bachelor of Medicine and Bachelor of Surgery)
- BDS (Bachelor of Dental Surgery)
- BPharm (Bachelor of Pharmacy)
- BSc Nursing
- Physiotherapy
- And other allied health courses

But here's what nobody tells you. Medical isn't just about becoming a doctor. There are so many other paths in healthcare that pay well and give you a great career.

### Science Degree Options

You can also go for pure science degrees:
- BSc Computer Science
- BSc Mathematics
- BSc Physics
- BSc Chemistry
- BSc Biology
- BSc Biotechnology

These degrees open doors to research teaching and even corporate jobs. Plus you can always do masters and specialize later.

### Commerce Options

Yes you can switch to commerce after 12th science. Options include:
- BCom (Bachelor of Commerce)
- BBA (Bachelor of Business Administration)
- CA (Chartered Accountancy)
- CMA (Cost and Management Accountancy)
- CS (Company Secretary)

Many science students actually do better in commerce because they have strong analytical skills.

### Arts and Humanities

You can also explore:
- BA Psychology
- BA Economics
- BA Political Science
- BA English
- And other arts streams

Don't let anyone tell you arts is "less than" science. Some of the highest paying jobs are in fields that start with arts degrees.

## How To Choose The Right Path For You

This is where most people mess up. They choose based on:
- What parents want
- What friends are doing
- What seems "prestigious"
- What pays the most

But the right way is to choose based on:
- How you actually think and learn
- What kind of work you enjoy
- What lifestyle you want
- What you're actually good at

## Questions To Ask Yourself

Before you decide ask yourself these questions:

1. Do I like solving problems or do I prefer creative work?
2. Do I want a stable job or am I okay with risk?
3. Do I want to work with people or with systems?
4. Do I want to study more after graduation or start working?
5. What kind of lifestyle do I actually want?

There are no wrong answers. But your answers will help you narrow down your options.

## What If I'm Still Confused?

If you're still confused after reading this that's totally normal. Most students are.

This is where diagnostic tests and career guidance tools can help. They analyze how you think how you learn and what you're good at. Then they show you which career paths actually match your personality and skills.

It's not about telling you what to do. It's about showing you what options exist and which ones might work for you.

## Common Mistakes To Avoid

Here are mistakes we see students make every year:

1. Choosing engineering just because it's "safe"
2. Going for medical because parents want it
3. Picking a course based on salary alone
4. Following friends without thinking
5. Not exploring all options before deciding

Don't be that student. Take your time. Do your research. Make an informed decision.

## Real Talk About Career Options

Let's be honest about what each path actually looks like:

**Engineering**: Good jobs but you need to be good at it. Not everyone gets placed. You need to keep learning new technologies.

**Medical**: Long study period. High stress. But stable career once you're done. Good respect in society.

**Science Degrees**: Great if you want to do research or teaching. Can lead to higher studies. Corporate jobs available too.

**Commerce**: Good for business minded people. CA CS CMA have great scope. BBA opens doors to management roles.

**Arts**: Underrated but has great options. Psychology economics and political science have good career paths.

## What About Salary?

Everyone asks about salary. Here's the truth:

- Engineering: Starting 3-8 lakhs. Can go up to 20+ lakhs with experience.
- Medical: Starting 5-10 lakhs. Can go up to 50+ lakhs as you specialize.
- Science: Starting 2-5 lakhs. Can go up with higher studies.
- Commerce: CA can earn 10+ lakhs. BBA leads to management roles with good pay.
- Arts: Starting 2-4 lakhs. Can go up significantly with specialization.

But here's what matters more than starting salary: job satisfaction work life balance and growth opportunities.

## The Bottom Line

There's no perfect choice. Every path has pros and cons. The key is finding the path that matches who you are and what you want.

Don't rush. Don't panic. Take your time. Do your research. Talk to people in different fields. Take career guidance tests. Then make a decision you can live with.

## Next Steps

If you're still confused here's what you can do:

1. Take a career diagnostic test to understand your strengths
2. Talk to people working in fields you're interested in
3. Research job opportunities and growth in different fields
4. Consider what lifestyle you actually want
5. Make a decision based on data not pressure

Remember: It's your life. It's your career. Make sure you're making the decision for yourself not for anyone else.

## Frequently Asked Questions

**Q: Can I switch from science to commerce after 12th?**
A: Yes absolutely. Many science students do well in commerce because they have strong analytical skills.

**Q: Is engineering really worth it in 2024?**
A: It depends on you. If you're good at it and enjoy it yes. If you're doing it just for the degree no.

**Q: What if I don't get into a good engineering college?**
A: You have other options. Consider other branches consider other fields or consider taking a gap year to prepare better.

**Q: Is medical the only good option after 12th science?**
A: No. There are many great options. Medical is just one path. Choose based on what you want not what others say.

**Q: Can I do MBA after science degree?**
A: Yes. Many science graduates do MBA and get great jobs in management consulting and business.
    `
  },
  "should-i-drop-for-jee": {
    title: "Should I Drop For JEE Complete Analysis",
    metaDescription: "Thinking about dropping a year for JEE? Get honest analysis of pros and cons. See real data on drop year success rates and make informed decision.",
    category: "JEE Preparation",
    readTime: "6 min read",
    date: "2024-01-10",
    gradient: "from-purple-500 to-pink-500",
    content: `
# Should I Drop For JEE Complete Analysis 2024

Thinking about dropping a year for JEE? You're not alone. Thousands of students face this decision every year. And most of them are confused.

Should you drop? Should you take admission somewhere? Should you try again?

Let's be honest. There's no one size fits all answer. But there is a way to figure out what's right for you. And that's what we're going to help you with today.

## What Does Dropping Actually Mean?

First let's be clear. Dropping doesn't mean you failed. It means you're giving yourself another chance to get into the college you want.

Some students drop because:
- They didn't get the rank they wanted
- They want to get into IITs or top NITs
- They feel they can do better with more preparation
- They want to try for JEE Advanced

And that's totally okay. Dropping is a valid choice if it's the right choice for you.

## The Reality Check

Before you decide let's look at the real numbers:

- About 30-40% of droppers improve their rank significantly
- About 20-30% get similar ranks
- About 30-40% actually get worse ranks

So dropping doesn't guarantee success. But it does give you another chance.

## Questions To Ask Yourself

Before you drop ask yourself these questions:

1. Why didn't I get the rank I wanted?
2. What will I do differently this time?
3. Can I handle the pressure of another year?
4. Do I have a backup plan if it doesn't work?
5. What's the worst that can happen?

Your answers will tell you if dropping is right for you.

## When Dropping Makes Sense

Dropping makes sense if:
- You were close to your target rank (within 5000-10000 ranks)
- You know exactly what went wrong and how to fix it
- You have a clear study plan for the drop year
- You can handle the mental pressure
- You have family support

## When Dropping Doesn't Make Sense

Dropping doesn't make sense if:
- You're dropping just because friends are dropping
- You don't have a clear plan
- You can't handle the pressure
- You're doing it to please parents
- You have a good backup option already

## The Drop Year Strategy

If you decide to drop here's what you need to do:

1. Analyze what went wrong in your first attempt
2. Create a detailed study plan
3. Focus on weak areas
4. Practice more mock tests
5. Stay mentally strong
6. Have a backup plan

## The Bottom Line

Dropping is a big decision. Don't make it lightly. But if you're clear about why you're dropping and what you'll do differently it can work.

Remember: It's your life. It's your decision. Make sure you're making it for yourself not for anyone else.
    `
  },
  "career-options-after-engineering": {
    title: "Career Options After Engineering 50+ Paths Explained",
    metaDescription: "Explore 50+ career paths after engineering. Get AI-powered career simulation job opportunities salary insights and personalized recommendations.",
    category: "CAREER PATHS",
    readTime: "10 MIN READ",
    date: "2024-01-05",
    gradient: "from-emerald-500 to-teal-500",
    content: `
# Career Options After Engineering 50+ Paths Explained

Just finished engineering? Or about to finish? And now you're wondering: "What next?"

You're not alone. Most engineering students face this question. And the answer isn't always obvious.

Here's the thing. Engineering opens way more doors than people tell you. It's not just about getting a job in your branch. There are so many paths you can take.

## Traditional Engineering Paths

### Software Development
- Frontend Developer
- Backend Developer
- Full Stack Developer
- Mobile App Developer
- DevOps Engineer

### Core Engineering Jobs
- Design Engineer
- Production Engineer
- Quality Engineer
- Research and Development
- Project Manager

## Non Traditional Paths

### Management
- MBA after engineering
- Product Manager
- Business Analyst
- Operations Manager
- Consulting

### Government Jobs
- UPSC Civil Services
- Engineering Services Exam
- Public Sector Undertakings
- Defense Services

### Entrepreneurship
- Start your own company
- Join a startup
- Freelancing
- Consulting

### Higher Studies
- Masters in Engineering
- PhD
- Research
- Teaching

## The Bottom Line

Engineering gives you options. Don't limit yourself. Explore. Experiment. Find what you actually want to do.

Remember: Your degree is just the beginning. Your career is what you make of it.
    `
  },
  "jee-class-11-preparation-guide": {
    title: "JEE Class 11 Preparation Guide Build Strong Foundation",
    metaDescription: "Complete JEE Class 11 preparation guide with study strategies foundation building tips and 2 year roadmap.",
    category: "JEE PREPARATION",
    readTime: "7 MIN READ",
    date: "2024-01-01",
    gradient: "from-orange-500 to-red-500",
    content: `
# JEE Class 11 Preparation Guide Build Strong Foundation

Class 11 is the most critical year for JEE preparation. Many students realize this too late. 

The syllabus is vast, and the concepts are foundational. If you master Class 11, half the battle is won.

## Why Class 11 Matters
- Foundational concepts for Class 12
- High weightage in JEE Advanced
- Development of problem-solving approach
- Setting a consistent study rhythm

## Key Subject Focus

### Physics
Focus on Mechanics. It's the heart of physics. Master vectors and kinematics before moving to dynamics.

### Chemistry
General Organic Chemistry (GOC) and Chemical Bonding are non-negotiable. Physical Chemistry requires heavy numerical practice.

### Mathematics
Coordinate Geometry and Trigonometry. These forms the base for calculus in Class 12.

## Pro Tips for Success
1. Never skip NCERT
2. Maintain separate formula notebooks
3. Practice daily for at least 4 hours
4. Don't pile up backlogs

Remember, JEE is a marathon, not a sprint.
    `
  },
  "jee-class-12-time-management": {
    title: "JEE Class 12 Time Management Balancing Boards and JEE",
    metaDescription: "Master time management for JEE Class 12. Learn how to balance board exams and JEE preparation effectively.",
    category: "JEE PREPARATION",
    readTime: "5 MIN READ",
    date: "2023-12-28",
    gradient: "from-indigo-500 to-purple-500",
    content: `
# JEE Class 12 Time Management Balancing Boards and JEE

The pressure of Class 12 is real. You have boards, practicals, and the ultimate JEE exam.

## The 60-40 Rule
Divide your time. 60% for JEE specific deep work, 40% for Board-specific theory and writing practice.

## Practical Scheduling
- Morning: High-intensity JEE problem solving
- Afternoon: Board syllabus reading
- Night: Revision and test analysis

## Managing Backlogs
Don't try to finish everything at once. Allocate 1 hour extra daily specifically for Class 11 revision.

Consistency is key to a high percentile.
    `
  },
  "career-options-after-12th-commerce": {
    title: "Career Options After 12th Commerce Ultimate Guide",
    metaDescription: "Discover best career options after 12th commerce. Compare BCom vs BBA explore CA CMA CS.",
    category: "CAREER GUIDANCE",
    readTime: "9 MIN READ",
    date: "2023-12-25",
    gradient: "from-rose-500 to-pink-500",
    content: `
# Career Options After 12th Commerce Ultimate Guide

Commerce isn't just about accounting. It's about understanding the global economy and business logic.

## Top Professional Courses
- Chartered Accountancy (CA)
- Company Secretary (CS)
- Cost and Management Accountant (CMA)
- Actuarial Science

## Graduation Paths
- B.Com (Honours)
- BBA (Bachelor of Business Administration)
- BMS (Bachelor of Management Studies)
- Economics (Honours)

## Emerging Fields
- Data Analytics in Finance
- Digital Marketing
- Wealth Management
- International Business

Your analytical skills are your biggest asset. Choose wisely.
    `
  }
};

export default function BlogPostPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (slug && blogPosts[slug]) {
      setPost(blogPosts[slug]);
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center relative">
          <SecurityGrid />
          <h1 className="text-4xl font-black mb-8 tracking-tighter uppercase">ACCESS DENIED</h1>
          <p className="text-slate-400 mb-8 font-mono tracking-widest text-xs">POST NOT FOUND IN DATABASE</p>
          <button
            onClick={() => router.push("/blog")}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] transition-all uppercase tracking-widest text-xs"
          >
            RETURN TO ARCHIVES
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <CyberGrid />
      <DataStream />
      <SecurityGrid />
      <NeuralGrid />

      {/* Article Container */}
      <article className="pt-32 pb-20 relative px-4 md:px-0">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${post.gradient} text-white text-[10px] font-black tracking-[0.2em] mb-8 mt-12 uppercase`}>
              {post.category}
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white mb-10 tracking-tighter leading-tight uppercase">
              {post.title}
            </h1>

            <div className="flex flex-wrap justify-center items-center gap-8 text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-indigo-400" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-indigo-400" />
                <span>{new Date(post.date).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <button className="flex items-center gap-2 hover:text-white transition-colors group">
                <Share2 size={14} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                <span>SHARE DATA</span>
              </button>
            </div>
          </motion.div>

          {/* Content Body */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 md:p-16 rounded-[40px] bg-white/5 border-white/10 backdrop-blur-xl relative"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-indigo-400 prose-headings:font-black prose-headings:tracking-tight">
              <div className="leading-relaxed space-y-8">
                {post.content.split('\n').map((line: string, index: number) => {
                  if (line.startsWith('# ')) {
                    return <h1 key={index} className="text-4xl md:text-5xl border-b border-white/5 pb-6 mb-12">{line.replace('# ', '')}</h1>;
                  } else if (line.startsWith('## ')) {
                    return <h2 key={index} className="text-3xl mt-16 mb-8 text-white flex items-center gap-4"><span className="w-8 h-[2px] bg-indigo-500" /> {line.replace('## ', '')}</h2>;
                  } else if (line.startsWith('### ')) {
                    return <h3 key={index} className="text-xl mt-12 mb-6 font-bold uppercase tracking-widest text-indigo-400">{line.replace('### ', '')}</h3>;
                  } else if (line.startsWith('- ')) {
                    return <li key={index} className="ml-6 list-none flex items-start gap-3 mb-4 text-slate-400 text-sm md:text-base">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                      {line.replace('- ', '')}
                    </li>;
                  } else if (line.trim() === '') {
                    return null;
                  } else if (line.trim()) {
                    return <p key={index} className="text-slate-400 text-sm md:text-base leading-relaxed md:leading-loose tracking-wide">{line}</p>;
                  }
                  return null;
                })}
              </div>
            </div>
          </motion.div>

          {/* Call to Action: Simulation Portal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 p-10 md:p-16 rounded-[48px] bg-gradient-to-br from-indigo-600/20 via-blue-600/10 to-transparent border border-indigo-500/30 relative overflow-hidden group text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1),transparent)] group-hover:scale-150 transition-transform duration-1000" />

            <div className="relative z-10">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_40px_rgba(79,70,229,0.4)] group-hover:rotate-[360deg] transition-transform duration-700">
                <Sparkles size={32} className="text-white" />
              </div>

              <h3 className="text-3xl md:text-4xl font-black text-white mb-6 uppercase tracking-tighter">
                SIMULATE YOUR <span className="text-indigo-500">NEXT MOVE</span>
              </h3>

              <p className="text-slate-400 prose-lg max-w-2xl mx-auto mb-10 font-medium">
                Our diagnostic engine processes millions of data points to predict your optimal career trajectory. Simulation, not speculation.
              </p>

              <button
                onClick={() => router.push("/graduate-analytics")}
                className="group/btn relative px-10 py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-600 hover:text-white transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">INITIATE DIAGNOSTIC SEQUENCE</span>
              </button>
            </div>
          </motion.div>
        </div>
      </article>


    </div>
  );
}
