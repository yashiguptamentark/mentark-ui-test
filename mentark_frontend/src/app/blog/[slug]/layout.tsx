import type { Metadata } from "next";

const blogPostsMetadata: Record<string, Metadata> = {
  "what-to-do-after-12th-science": {
    title: "What To Do After 12th Science Complete Guide 2024 | Mentark",
    description: "Confused about what to do after 12th science? Get complete guide to engineering medical commerce and other career options. Make the right decision with real insights.",
    keywords: "what to do after 12th science, career options after 12th science, engineering vs medical, career guidance after 12th",
  },
  "should-i-drop-for-jee": {
    title: "Should I Drop For JEE Complete Analysis 2024 | Mentark",
    description: "Thinking about dropping a year for JEE? Get honest analysis of pros and cons. See real data on drop year success rates and make informed decision.",
    keywords: "should I drop for JEE, JEE drop year, JEE repeater strategy, JEE second attempt",
  },
  "career-options-after-engineering": {
    title: "Career Options After Engineering 50+ Paths Explained | Mentark",
    description: "Explore 50+ career paths after engineering. Get AI-powered career simulation job opportunities salary insights and personalized recommendations.",
    keywords: "career options after engineering, jobs after engineering, engineering career paths, MBA after engineering",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const postMetadata = blogPostsMetadata[slug] || {
    title: "Blog Post | Mentark",
    description: "Read our latest blog post on career guidance and JEE NEET preparation.",
  };

  return {
    ...postMetadata,
    openGraph: {
      title: postMetadata.title as string,
      description: postMetadata.description as string,
      url: `https://mentark.com/blog/${slug}`,
      siteName: "Mentark",
      type: "article",
    },
    robots: "index, follow",
    alternates: {
      canonical: `https://mentark.com/blog/${slug}`,
    },
  };
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
