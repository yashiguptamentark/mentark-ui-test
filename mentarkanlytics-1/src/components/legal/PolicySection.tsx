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
    <section id={id} className="mb-6 sm:mb-8 scroll-mt-20 sm:scroll-mt-24">
      <HeadingTag className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4 mt-6 sm:mt-8 first:mt-0">
        {title}
      </HeadingTag>
      <div className="text-slate-700 leading-relaxed space-y-3 sm:space-y-4 text-sm sm:text-base">
        {children}
      </div>
    </section>
  );
}
