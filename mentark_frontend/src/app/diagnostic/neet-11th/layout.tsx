import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NEET Class 11 Diagnostic Test Free Online AI Analysis 2024",
  description: "Free NEET Class 11 diagnostic test with AI analysis. Get foundation assessment 2 year roadmap and biology chemistry physics strategies. Start your NEET journey with strong base.",
  keywords: ["NEET Class 11", "NEET 11th diagnostic test", "NEET foundation building", "NEET preparation roadmap", "NEET Class 11 strategy"],
  openGraph: {
    title: "NEET Class 11 Diagnostic Test Free Online AI Analysis",
    description: "Free NEET Class 11 diagnostic test with AI analysis. Get foundation assessment and 2 year roadmap.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NEET11thLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
