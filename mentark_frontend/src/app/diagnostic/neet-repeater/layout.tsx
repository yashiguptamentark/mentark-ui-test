import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NEET Repeater Diagnostic Test Free AI Comeback Strategy 2024",
  description: "NEET repeater diagnostic test with comeback strategy. Get psychology aware insights rank rebound prediction and recovery plan. Turn your second attempt into success with AI guidance.",
  keywords: ["NEET repeater", "NEET second attempt", "NEET comeback strategy", "NEET rank improvement", "NEET repeater success"],
  openGraph: {
    title: "NEET Repeater Diagnostic Test Free AI Comeback Strategy",
    description: "NEET repeater diagnostic test with comeback strategy. Get psychology aware insights and recovery plan.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NEETRepeaterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
