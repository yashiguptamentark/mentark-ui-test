"use client";

interface PolicySectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  level?: 1 | 2 | 3;
}

export default function PolicySection({
  id,
  title,
  children,
  level = 2,
}: PolicySectionProps) {
  const HeadingTag = `h${level}` as 'h1' | 'h2' | 'h3';

  return (
    <section id={id} className="mb-10 sm:mb-16 scroll-mt-32 first:mt-0">
      <HeadingTag className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6 tracking-tight">
        {title}
      </HeadingTag>
      <div className="text-neutral-600 leading-loose space-y-4 sm:space-y-6 text-sm sm:text-base selection:bg-indigo-100">
        {children}
      </div>
    </section>
  );
}
