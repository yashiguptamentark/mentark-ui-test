"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp, ChevronRight } from "lucide-react";


interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
  tableOfContents?: Array<{ id: string; title: string }>;
  relatedPolicies?: Array<{ title: string; href: string }>;
}

export default function PolicyLayout({
  title,
  lastUpdated,
  children,
  tableOfContents = [],
  relatedPolicies = [],
}: PolicyLayoutProps) {
  const router = useRouter();
  const [isTocOpen, setIsTocOpen] = useState(false);

  const handleTocClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsTocOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      {/* Header is global */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-32 sm:pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500 mb-8 sm:mb-12 print:hidden">
          <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-400">Legal</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-900 font-medium">{title}</span>
        </nav>

        <div className="grid lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Main Content Column */}
          <article className="lg:col-span-3">
            <header className="mb-10 sm:mb-16">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4 tracking-tight leading-tight">
                {title}
              </h1>
              <div className="flex items-center gap-4 text-xs sm:text-sm text-neutral-500">
                <span>Last Updated: {lastUpdated}</span>
                <span className="hidden sm:inline w-1 h-1 bg-neutral-300 rounded-full" />
                <span className="hidden sm:inline">Legal Review Pending</span>
              </div>
            </header>

            <div className="prose prose-neutral max-w-none prose-lg prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-neutral-900 prose-p:text-neutral-600 prose-li:text-neutral-600 leading-relaxed sm:leading-loose text-neutral-600">
              {children}
            </div>

            {/* Related Policies - Clean Cards */}
            {relatedPolicies.length > 0 && (
              <section className="mt-16 sm:mt-24 pt-12 border-t border-neutral-200 print:hidden">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6">
                  Related Documents
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {relatedPolicies.map((policy) => (
                    <Link
                      key={policy.href}
                      href={policy.href}
                      className="group p-6 bg-white border border-neutral-200 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all"
                    >
                      <h3 className="font-semibold text-neutral-900 group-hover:text-indigo-600 transition-colors mb-1">
                        {policy.title}
                      </h3>
                      <p className="text-sm text-neutral-500">View Mentark's {policy.title.toLowerCase()}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Print Footer */}
            <div className="hidden print:block mt-12 pt-8 border-t border-neutral-200 text-xs text-neutral-400 text-center">
              © 2026 Mentark Systems. All rights reserved. Generated from mentark.com
            </div>
          </article>

          {/* Table of Contents Column (Sticky Right) */}
          {tableOfContents.length > 0 && (
            <aside className="print:hidden">
              <div className="lg:sticky lg:top-32 space-y-6">
                {/* Mobile TOC Collapsible */}
                <div className="lg:hidden">
                  <button
                    onClick={() => setIsTocOpen(!isTocOpen)}
                    className="w-full bg-white rounded-xl p-4 border border-neutral-200 flex items-center justify-between shadow-sm"
                  >
                    <span className="font-semibold text-neutral-900 text-sm uppercase tracking-wider">
                      Contents
                    </span>
                    {isTocOpen ? (
                      <ChevronUp className="w-5 h-5 text-neutral-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-neutral-500" />
                    )}
                  </button>
                  {isTocOpen && (
                    <nav className="mt-2 bg-white rounded-xl p-4 border border-neutral-200 shadow-md">
                      <ul className="space-y-3">
                        {tableOfContents.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              onClick={(e) => handleTocClick(e, item.id)}
                              className="text-sm text-neutral-500 hover:text-indigo-600 transition-colors block py-1 font-medium"
                            >
                              {item.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}
                </div>

                {/* Desktop TOC */}
                <div className="hidden lg:block">
                  <nav className="space-y-4">
                    <h2 className="font-bold text-neutral-900 text-xs uppercase tracking-[0.2em] mb-6">
                      On This Page
                    </h2>
                    <ul className="space-y-4 border-l-2 border-neutral-200 pl-4">
                      {tableOfContents.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => handleTocClick(e, item.id)}
                            className="text-sm text-neutral-500 hover:text-indigo-600 transition-all block relative py-1 hover:translate-x-1"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* Trust Badge / Info Card */}
                  <div className="mt-12 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                    <h3 className="text-indigo-900 font-bold text-sm mb-2">Transparency First</h3>
                    <p className="text-xs text-indigo-700/80 leading-relaxed">
                      We believe in clear communication. If anything in this policy is unclear, please contact us.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Print-only styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .max-w-7xl {
            max-width: 100% !important;
            padding: 0 !important;
          }
          main {
            padding-top: 0 !important;
          }
          article {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
