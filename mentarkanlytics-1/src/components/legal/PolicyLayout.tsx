"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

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

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-3 sm:mb-4"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">Back to Home</span>
          </button>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Table of Contents - Mobile Collapsible */}
          {tableOfContents.length > 0 && (
            <>
              {/* Mobile TOC */}
              <aside className="lg:hidden">
                <button
                  onClick={() => setIsTocOpen(!isTocOpen)}
                  className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between hover:bg-slate-100 transition-colors"
                >
                  <h2 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">
                    Table of Contents
                  </h2>
                  {isTocOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-600" />
                  )}
                </button>
                {isTocOpen && (
                  <nav className="mt-2 bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <ul className="space-y-2">
                      {tableOfContents.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              const element = document.getElementById(item.id);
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
                            }}
                            className="text-sm text-slate-600 hover:text-slate-900 transition-colors block py-1.5 cursor-pointer"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </aside>

              {/* Desktop TOC */}
              <aside className="hidden lg:block">
                <div className="sticky top-24">
                  <nav className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h2 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                      Table of Contents
                    </h2>
                    <ul className="space-y-2">
                      {tableOfContents.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              const element = document.getElementById(item.id);
                              if (element) {
                                const headerOffset = 100;
                                const elementPosition = element.getBoundingClientRect().top;
                                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                                window.scrollTo({
                                  top: offsetPosition,
                                  behavior: 'smooth'
                                });
                              }
                            }}
                            className="text-sm text-slate-600 hover:text-slate-900 transition-colors block py-1 cursor-pointer"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>
            </>
          )}

          {/* Main Content */}
          <article className={tableOfContents.length > 0 ? "lg:col-span-3" : "lg:col-span-4"}>
            <div className="prose prose-slate max-w-none prose-sm sm:prose-base">
              {children}
            </div>

            {/* Related Policies */}
            {relatedPolicies.length > 0 && (
              <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200">
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4">
                  Related Policies
                </h2>
                <ul className="space-y-2">
                  {relatedPolicies.map((policy) => (
                    <li key={policy.href}>
                      <Link
                        href={policy.href}
                        className="text-blue-600 hover:text-blue-700 underline text-sm sm:text-base"
                      >
                        {policy.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Back to Home */}
            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200">
              <button
                onClick={() => router.push("/")}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
