import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NEET Class 12 Diagnostic Test Free AI Time Management 2024",
  description: "NEET Class 12 diagnostic test with time management analysis. Get board NEET balance strategy chapter prioritization and rank improvement plan. Optimize preparation with AI insights.",
  keywords: ["NEET Class 12", "NEET 12th diagnostic test", "NEET time management", "board NEET balance", "NEET rank improvement"],
  openGraph: {
    title: "NEET Class 12 Diagnostic Test Free AI Time Management",
    description: "NEET Class 12 diagnostic test with time management analysis. Get board NEET balance strategy.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NEET12thLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
