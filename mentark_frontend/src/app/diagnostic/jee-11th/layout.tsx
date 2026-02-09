import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JEE Class 11 Diagnostic Test Free Online AI Analysis 2024",
  description: "Free JEE Class 11 diagnostic test with AI analysis. Get foundation assessment 2 year roadmap and study strategies. Start your JEE journey right with personalized insights that work.",
  keywords: ["JEE Class 11", "JEE 11th diagnostic test", "JEE foundation building", "JEE preparation roadmap", "JEE Class 11 strategy"],
  openGraph: {
    title: "JEE Class 11 Diagnostic Test Free Online AI Analysis",
    description: "Free JEE Class 11 diagnostic test with AI analysis. Get foundation assessment and 2 year roadmap.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JEE11thLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
