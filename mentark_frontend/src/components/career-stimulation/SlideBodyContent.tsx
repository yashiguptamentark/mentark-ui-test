/**
 * Shared component for rendering slide body content
 * Handles both plain text and structured JSON content
 */

"use client";

interface SlideBodyContentProps {
  body: string | any;
  theme?: 'dark' | 'light';
}

const darkTheme = {
  text: 'text-slate-200',
  textSecondary: 'text-slate-300',
  bg: 'bg-slate-700/30',
  border: 'border-slate-600/30',
  heading: 'text-blue-300',
  listItem: 'text-slate-200',
};

const lightTheme = {
  text: 'text-slate-700',
  textSecondary: 'text-slate-600',
  bg: 'bg-slate-100/50',
  border: 'border-slate-300/50',
  heading: 'text-blue-600',
  listItem: 'text-slate-700',
};

// Component to render structured content in a nice format
function StructuredContentRenderer({ content, theme = 'dark' }: { content: any; theme?: 'dark' | 'light' }) {
  const colors = theme === 'light' ? lightTheme : darkTheme;
  // Handle null or undefined
  if (content === null || content === undefined) {
    return null;
  }
  
  // Handle strings
  if (typeof content === 'string') {
    // If string is empty or just whitespace, don't render
    if (!content.trim()) {
      return null;
    }
    return (
      <p className={`${colors.text} leading-relaxed sm:leading-loose whitespace-pre-line text-sm sm:text-base md:text-lg mb-4`}>
        {content}
      </p>
    );
  }
  
  // Handle numbers and booleans
  if (typeof content === 'number' || typeof content === 'boolean') {
    return (
      <p className={`${colors.text} text-sm sm:text-base md:text-lg mb-4`}>
        {String(content)}
      </p>
    );
  }
  
  // Handle arrays
  if (Array.isArray(content)) {
    if (content.length === 0) {
      return null;
    }
    
    // Check if all items are strings (simple list)
    if (content.every(item => typeof item === 'string')) {
      return (
        <ul className={`list-disc list-inside space-y-2 ${colors.listItem} text-sm sm:text-base md:text-lg mb-4 ml-4`}>
          {content.map((item, idx) => (
            <li key={idx} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      );
    }
    
    // Mixed or object array - render each item
    return (
      <div className="space-y-4 mb-4">
        {content.map((item, idx) => (
          <div key={idx} className={`border-l-2 ${colors.border.replace('/30', '/50')} pl-4`}>
            <StructuredContentRenderer content={item} theme={theme} />
          </div>
        ))}
      </div>
    );
  }
  
  // Handle objects
  if (typeof content === 'object' && content !== null) {
    const entries = Object.entries(content);
    
    if (entries.length === 0) {
      return null;
    }
    
    return (
      <div className="space-y-6 mb-6">
        {entries.map(([key, value]) => {
          // Skip null/undefined values
          if (value === null || value === undefined) {
            return null;
          }
          
          const isArray = Array.isArray(value);
          const isString = typeof value === 'string';
          const isObject = typeof value === 'object' && value !== null && !isArray;
          
          // Format key for display
          const displayKey = key
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase());
          
          return (
            <div key={key} className={`${colors.bg} rounded-lg p-4 sm:p-5 border ${colors.border}`}>
              <h4 className={`${colors.heading} font-semibold text-base sm:text-lg md:text-xl mb-3`}>
                {displayKey}
              </h4>
              <div className={`${colors.text} leading-relaxed`}>
                {isArray && Array.isArray(value) && value.length > 0 && value.every((item: any) => typeof item === 'string') ? (
                  <ul className={`list-disc list-inside space-y-2 ${colors.listItem} text-sm sm:text-base md:text-lg ml-4`}>
                    {value.map((item: string, idx: number) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                ) : isString && value.trim() ? (
                  <p className={`${colors.text} text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-line`}>
                    {value}
                  </p>
                ) : (
                  <StructuredContentRenderer content={value} theme={theme} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  
  // Fallback for any other type
  return (
    <div className={`${colors.text} leading-relaxed text-sm sm:text-base md:text-lg`}>
      {String(content)}
    </div>
  );
}

// Component to render slide body content (handles both string and structured data)
export default function SlideBodyContent({ body, theme = 'dark' }: SlideBodyContentProps) {
  const colors = theme === 'light' ? lightTheme : darkTheme;
  // Debug: Log the body type and first 100 chars
  if (process.env.NODE_ENV === 'development') {
    console.log('[SlideBodyContent] Body type:', typeof body, 'Preview:', 
      typeof body === 'string' ? body.substring(0, 100) : JSON.stringify(body).substring(0, 100));
  }
  
  // If body is already a string, try to parse it as JSON first
  if (typeof body === 'string') {
    const trimmed = body.trim();
    
    // Check if it looks like JSON (starts with { or [)
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(body);
        // Successfully parsed - render as structured content
        if (process.env.NODE_ENV === 'development') {
          console.log('[SlideBodyContent] Successfully parsed JSON');
        }
        return <StructuredContentRenderer content={parsed} theme={theme} />;
      } catch (e) {
        if (process.env.NODE_ENV === 'development') {
          console.warn('[SlideBodyContent] JSON parse failed, trying to extract JSON:', e);
        }
        // JSON parsing failed - might be malformed JSON or just text that looks like JSON
        // Try to extract JSON from the string if it's embedded
        const jsonMatch = body.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const extracted = JSON.parse(jsonMatch[0]);
            if (process.env.NODE_ENV === 'development') {
              console.log('[SlideBodyContent] Successfully extracted and parsed JSON');
            }
            return <StructuredContentRenderer content={extracted} theme={theme} />;
          } catch (e2) {
            if (process.env.NODE_ENV === 'development') {
              console.warn('[SlideBodyContent] JSON extraction also failed:', e2);
            }
            // Still failed, render as plain text
          }
        }
        // Render as plain text if JSON parsing fails
        return (
          <div className={`${colors.text} leading-relaxed sm:leading-loose whitespace-pre-line text-sm sm:text-base md:text-lg`}>
            {body}
          </div>
        );
      }
    }
    // Plain text (doesn't look like JSON)
    return (
      <div className={`${colors.text} leading-relaxed sm:leading-loose whitespace-pre-line text-sm sm:text-base md:text-lg`}>
        {body}
      </div>
    );
  }
  
  // If body is an object, render it as structured content
  if (typeof body === 'object' && body !== null) {
    if (process.env.NODE_ENV === 'development') {
      console.log('[SlideBodyContent] Rendering object directly');
    }
    return <StructuredContentRenderer content={body} theme={theme} />;
  }
  
  // Fallback - convert to string and render
  if (process.env.NODE_ENV === 'development') {
    console.warn('[SlideBodyContent] Using fallback render for type:', typeof body);
  }
  return (
    <div className={`${colors.text} leading-relaxed sm:leading-loose text-sm sm:text-base md:text-lg`}>
      {String(body)}
    </div>
  );
}

