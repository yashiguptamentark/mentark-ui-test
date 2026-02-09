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
