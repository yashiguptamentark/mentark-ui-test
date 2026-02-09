import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JEE Repeater Diagnostic Test Free AI Comeback Strategy 2024",
  description: "JEE repeater diagnostic test with comeback strategy. Get psychology aware insights rank rebound prediction and recovery plan. Turn your second attempt into success with AI guidance.",
  keywords: ["JEE repeater", "JEE second attempt", "JEE comeback strategy", "JEE rank improvement", "JEE repeater success"],
  openGraph: {
    title: "JEE Repeater Diagnostic Test Free AI Comeback Strategy",
    description: "JEE repeater diagnostic test with comeback strategy. Get psychology aware insights and recovery plan.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JEERepeaterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
