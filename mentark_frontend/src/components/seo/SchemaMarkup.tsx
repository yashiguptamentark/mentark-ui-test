"use client";

import { useEffect } from "react";

interface OrganizationSchemaProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  socialLinks?: string[];
}

interface WebsiteSchemaProps {
  name?: string;
  url?: string;
  searchUrl?: string;
}

export function OrganizationSchema({
  name = "Mentark",
  url = "https://mentark.com",
  logo = "https://mentark.com/logo.png",
  description = "AI powered educational analytics platform for JEE NEET students and college graduates",
  socialLinks = [],
}: OrganizationSchemaProps) {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name,
      url,
      logo,
      description,
      ...(socialLinks.length > 0 && {
        sameAs: socialLinks,
      }),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    script.id = "organization-schema";
    
    // Remove existing if present
    const existing = document.getElementById("organization-schema");
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("organization-schema");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [name, url, logo, description, socialLinks]);

  return null;
}

export function WebsiteSchema({
  name = "Mentark",
  url = "https://mentark.com",
  searchUrl = "https://mentark.com/search?q={search_term_string}",
}: WebsiteSchemaProps) {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name,
      url,
      potentialAction: {
        "@type": "SearchAction",
        target: searchUrl,
        "query-input": "required name=search_term_string",
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    script.id = "website-schema";
    
    // Remove existing if present
    const existing = document.getElementById("website-schema");
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("website-schema");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [name, url, searchUrl]);

  return null;
}

interface FAQSchemaProps {
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

export function FAQSchema({ questions }: FAQSchemaProps) {
  useEffect(() => {
    if (questions.length === 0) return;

    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.answer,
        },
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    script.id = "faq-schema";
    
    // Remove existing if present
    const existing = document.getElementById("faq-schema");
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("faq-schema");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [questions]);

  return null;
}

interface CourseSchemaProps {
  name: string;
  description: string;
  provider: string;
  educationalLevel?: string;
  timeRequired?: string;
}

export function CourseSchema({
  name,
  description,
  provider = "Mentark",
  educationalLevel = "High School",
  timeRequired = "PT30M",
}: CourseSchemaProps) {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Course",
      name,
      description,
      provider: {
        "@type": "Organization",
        name: provider,
      },
      educationalLevel,
      timeRequired,
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    script.id = "course-schema";
    
    // Remove existing if present
    const existing = document.getElementById("course-schema");
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("course-schema");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [name, description, provider, educationalLevel, timeRequired]);

  return null;
}

interface BreadcrumbSchemaProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  useEffect(() => {
    if (items.length === 0) return;

    const schema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    script.id = "breadcrumb-schema";
    
    // Remove existing if present
    const existing = document.getElementById("breadcrumb-schema");
    if (existing) existing.remove();
    
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("breadcrumb-schema");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [items]);

  return null;
}
