import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentark Blog Career Guidance JEE NEET Preparation Guides",
  description: "Get real advice and data driven insights on career guidance JEE NEET preparation and career options after 12th. No fluff just clarity.",
  keywords: "career guidance blog, JEE preparation blog, NEET preparation blog, career options after 12th, engineering career paths, commerce career options",
  openGraph: {
    title: "Mentark Blog Career Guidance JEE NEET Preparation Guides",
    description: "Get real advice and data driven insights on career guidance JEE NEET preparation and career options after 12th. No fluff just clarity.",
    url: "https://mentark.com/blog",
    siteName: "Mentark",
    type: "website",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://mentark.com/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
