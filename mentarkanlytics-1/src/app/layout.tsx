import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth";
import ConditionalLayout from "@/components/layout/ConditionalLayout";

// Prevent build-time prerender failures in Docker (many routes depend on client-only state like search params/sessionStorage).
export const dynamic = "force-dynamic";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mentark Free JEE NEET Diagnostic Tests AI Career Guidance",
  description: "Get free JEE and NEET diagnostic tests with AI chapter analysis. Find your perfect career path after 12th engineering commerce or science. Make smart decisions with real data not guesswork.",
  keywords: ["JEE diagnostic test", "NEET diagnostic test", "career options after 12th", "JEE preparation", "NEET preparation", "career guidance", "AI powered analytics"],
  openGraph: {
    title: "Mentark Free JEE NEET Diagnostic Tests AI Career Guidance",
    description: "Get free JEE and NEET diagnostic tests with AI chapter analysis. Find your perfect career path after 12th.",
    type: "website",
    siteName: "Mentark",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentark Free JEE NEET Diagnostic Tests AI Career Guidance",
    description: "Get free JEE and NEET diagnostic tests with AI chapter analysis. Find your perfect career path after 12th.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Server-side logging for hydration debugging
  if (typeof window === 'undefined') {
    console.log('[HYDRATION DEBUG] RootLayout rendering on SERVER');
  }
  
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Cache-Control" content="no-store, no-cache, must-revalidate" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Force clear old cache on page load
              if (typeof window !== 'undefined') {
                // Clear service workers
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations()
                    .then(function(registrations) {
                      for(let registration of registrations) {
                        registration.unregister().catch(function(error) {
                          // Silently handle unregistration errors
                          if (process.env.NODE_ENV === 'development') {
                            console.warn('Service worker unregistration failed:', error);
                          }
                        });
                      }
                    })
                    .catch(function(error) {
                      // Silently handle registration retrieval errors
                      if (process.env.NODE_ENV === 'development') {
                        console.warn('Service worker registration retrieval failed:', error);
                      }
                    });
                }
                // Clear old session storage
                const oldKeys = [];
                for (let i = 0; i < sessionStorage.length; i++) {
                  const key = sessionStorage.key(i);
                  if (key && (key.includes('nexus') || key.includes('Nexus') || key.includes('psychometrics') || key.includes('trajectory'))) {
                    oldKeys.push(key);
                  }
                }
                oldKeys.forEach(key => sessionStorage.removeItem(key));
                
                // Initialize cookie system (hybrid approach)
                try {
                  const { initializeCookies } = require('@/lib/utils/cookie-migration-helper');
                  initializeCookies();
                } catch (e) {
                  // Silently fail if module not available
                }
                
                // HYDRATION DEBUG: Catch and log detailed hydration errors
                window.addEventListener('error', function(event) {
                  if (event.error && event.error.message && event.error.message.includes('310')) {
                    console.error('[HYDRATION DEBUG] React Error #310 caught:', {
                      message: event.error.message,
                      stack: event.error.stack,
                      filename: event.filename,
                      lineno: event.lineno,
                      colno: event.colno,
                    });
                    
                    // Try to find the mismatched element
                    setTimeout(function() {
                      const body = document.body;
                      if (body) {
                        console.log('[HYDRATION DEBUG] Document body HTML length:', body.innerHTML.length);
                        console.log('[HYDRATION DEBUG] Document body first 500 chars:', body.innerHTML.substring(0, 500));
                      }
                    }, 100);
                  }
                });
                
                // HYDRATION DEBUG: Log when React hydration starts
                const originalConsoleError = console.error;
                console.error = function(...args) {
                  const message = args.join(' ');
                  if (message.includes('310') || message.includes('hydration') || message.includes('Hydration')) {
                    console.log('[HYDRATION DEBUG] Hydration error detected:', args);
                  }
                  originalConsoleError.apply(console, args);
                };
              }
            `,
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} antialiased`}
      >
        {/* Invisible text to trigger font preload immediately */}
        <span style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', fontSize: '1px' }} className="font-sans font-mono">
          A
        </span>
        <AuthProvider>
          <ConditionalLayout>
            {children}
          </ConditionalLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
