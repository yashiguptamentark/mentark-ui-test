import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JEE Class 12 Diagnostic Test Free AI Time Management 2024",
  description: "JEE Class 12 diagnostic test with time management analysis. Get board JEE balance strategy chapter prioritization and rank improvement plan. Optimize your preparation with AI insights.",
  keywords: ["JEE Class 12", "JEE 12th diagnostic test", "JEE time management", "board JEE balance", "JEE rank improvement"],
  openGraph: {
    title: "JEE Class 12 Diagnostic Test Free AI Time Management",
    description: "JEE Class 12 diagnostic test with time management analysis. Get board JEE balance strategy.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JEE12thLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
