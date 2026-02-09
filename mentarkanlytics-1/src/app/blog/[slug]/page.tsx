"use client";

import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Clock, Calendar } from "lucide-react";
import { useEffect, useState } from "react";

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
    category: "Career Paths",
    readTime: "10 min read",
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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Post Not Found</h1>
          <button
            onClick={() => router.push("/blog")}
            className="px-6 py-3 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Article - Header/Footer from ConditionalLayout */}
      <article className="py-8 md:py-12 bg-white">
        <div className="mx-auto max-w-4xl px-4 md:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 md:mb-12"
          >
            <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${post.gradient} text-white text-xs md:text-sm font-semibold mb-3 md:mb-4`}>
              {post.category}
            </div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-3 md:mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-xs md:text-sm">{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-xs md:text-sm">{new Date(post.date).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <div className="text-slate-700 leading-relaxed space-y-4 md:space-y-6 text-sm md:text-base">
              {post.content.split('\n').map((line: string, index: number) => {
                if (line.startsWith('# ')) {
                  return <h1 key={index} className="text-2xl md:text-3xl font-bold text-slate-900 mt-8 md:mt-12 mb-4 md:mb-6">{line.replace('# ', '')}</h1>;
                } else if (line.startsWith('## ')) {
                  return <h2 key={index} className="text-xl md:text-2xl font-bold text-slate-900 mt-6 md:mt-10 mb-3 md:mb-4">{line.replace('## ', '')}</h2>;
                } else if (line.startsWith('### ')) {
                  return <h3 key={index} className="text-lg md:text-xl font-bold text-slate-900 mt-6 md:mt-8 mb-2 md:mb-3">{line.replace('### ', '')}</h3>;
                } else if (line.startsWith('- ')) {
                  return <li key={index} className="ml-4 md:ml-6 list-disc mb-1 md:mb-2">{line.replace('- ', '')}</li>;
                } else if (line.startsWith('**') && line.endsWith('**')) {
                  return <p key={index} className="font-semibold text-slate-900 mt-3 md:mt-4 mb-2 md:mb-3">{line.replace(/\*\*/g, '')}</p>;
                } else if (line.trim() === '') {
                  return <br key={index} />;
                } else if (line.trim()) {
                  return <p key={index} className="mb-3 md:mb-4 leading-relaxed">{line}</p>;
                }
                return null;
              })}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 md:mt-12 lg:mt-16 p-6 md:p-8 bg-gradient-to-r from-[var(--color-electric)]/10 to-[var(--color-rose)]/10 rounded-xl md:rounded-2xl border-2 border-[var(--color-electric)]/20 text-center"
          >
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-slate-900 mb-3 md:mb-4">
              Still Confused About Your Career?
            </h3>
            <p className="text-sm md:text-base text-slate-700 mb-4 md:mb-6">
              Take our free diagnostic test and get personalized career guidance based on how you actually think and learn.
            </p>
            <button
              onClick={() => router.push("/graduate-analytics")}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white rounded-lg md:rounded-xl font-bold text-base md:text-lg hover:shadow-2xl hover:scale-105 transition-all"
            >
              Start Your Analysis
            </button>
          </motion.div>
        </div>
      </article>
    </div>
  );
}
