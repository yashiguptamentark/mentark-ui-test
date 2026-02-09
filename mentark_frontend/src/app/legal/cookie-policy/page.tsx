import PolicyLayout from "@/components/legal/PolicyLayout";
import PolicySection from "@/components/legal/PolicySection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Mentark",
  description: "Mentark's Cookie Policy - Learn about how we use cookies and similar tracking technologies on our platform.",
  robots: "index, follow",
};

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "what-are-cookies", title: "What Are Cookies?" },
  { id: "types-of-cookies", title: "Types of Cookies We Use" },
  { id: "purpose-of-cookies", title: "Purpose of Cookies" },
  { id: "third-party-cookies", title: "Third-Party Cookies" },
  { id: "managing-cookies", title: "Managing Cookies" },
  { id: "other-tracking", title: "Other Tracking Technologies" },
  { id: "updates", title: "Updates to This Policy" },
  { id: "contact", title: "Contact Us" },
];

const relatedPolicies = [
  { title: "Privacy Policy", href: "/legal/privacy-policy" },
  { title: "Terms of Service", href: "/legal/terms-of-service" },
];

export default function CookiePolicyPage() {
  return (
    <PolicyLayout
      title="Cookie Policy"
      lastUpdated="January 19, 2026"
      tableOfContents={tableOfContents}
      relatedPolicies={relatedPolicies}
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          This Cookie Policy explains how Mentark ("we," "our," or "us") uses cookies and similar tracking technologies on our website and platform. This Policy should be read in conjunction with our <a href="/legal/privacy-policy" className="text-indigo-600 hover:text-indigo-700 underline">Privacy Policy</a>.
        </p>
        <p>
          By using our services, you consent to the use of cookies as described in this Cookie Policy. If you do not agree with this Policy, please adjust your browser settings or do not use our services.
        </p>
      </PolicySection>

      <PolicySection id="what-are-cookies" title="2. What Are Cookies?">
        <p>
          Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when you visit a website. Cookies allow the website to recognize your device and store certain information about your preferences or past actions.
        </p>
        <p>
          Cookies can be:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Session Cookies:</strong> Temporary cookies that are deleted when you close your browser</li>
          <li><strong>Persistent Cookies:</strong> Cookies that remain on your device for a set period or until you delete them</li>
          <li><strong>First-Party Cookies:</strong> Set by the website you are visiting (Mentark)</li>
          <li><strong>Third-Party Cookies:</strong> Set by other websites or services (e.g., analytics providers)</li>
        </ul>
      </PolicySection>

      <PolicySection id="types-of-cookies" title="3. Types of Cookies We Use">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.1. Essential Cookies</h3>
        <p>
          These cookies are necessary for our website to function properly. They enable core functionality such as:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>User authentication and session management</li>
          <li>Remembering your preferences and settings</li>
          <li>Maintaining your session across page visits</li>
          <li>Security and fraud prevention</li>
        </ul>
        <p className="mt-3">
          <strong>Cookie Name:</strong> mentark_user_id, mentark_anonymous_id, mentark_session_id<br />
          <strong>Duration:</strong> 30 days (user_id), 1 year (anonymous_id), 1 day (session_id)<br />
          <strong>Purpose:</strong> User identification and session management
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.2. Functional Cookies</h3>
        <p>
          These cookies enhance your experience by remembering your preferences:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Language preferences</li>
          <li>Display settings</li>
          <li>Previous interactions with our platform</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.3. Analytics Cookies</h3>
        <p>
          These cookies help us understand how visitors use our website:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Page views and navigation patterns</li>
          <li>Time spent on pages</li>
          <li>Error tracking and debugging</li>
        </ul>
        <p className="mt-3">
          <strong>Third-Party Service:</strong> Sentry (error tracking)<br />
          <strong>Purpose:</strong> Error monitoring and platform improvement
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.4. Payment Cookies</h3>
        <p>
          These cookies are used during the payment process:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Maintaining payment session information</li>
          <li>Preventing payment fraud</li>
          <li>Ensuring secure transaction processing</li>
        </ul>
        <p className="mt-3">
          <strong>Cookie Name:</strong> mentark_payment_session<br />
          <strong>Duration:</strong> 1 hour<br />
          <strong>Purpose:</strong> Payment session management
        </p>
      </PolicySection>

      <PolicySection id="purpose-of-cookies" title="4. Purpose of Cookies">
        <p>We use cookies for the following purposes:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Authentication:</strong> To identify you when you return to our platform and maintain your session</li>
          <li><strong>User Experience:</strong> To remember your preferences and provide a personalized experience</li>
          <li><strong>Analytics:</strong> To analyze how our services are used and improve our platform</li>
          <li><strong>Security:</strong> To protect against fraud and ensure the security of our platform</li>
          <li><strong>Payment Processing:</strong> To facilitate secure payment transactions through Razorpay</li>
          <li><strong>Service Delivery:</strong> To enable core functionality and features of our platform</li>
        </ul>
      </PolicySection>

      <PolicySection id="third-party-cookies" title="5. Third-Party Cookies">
        <p>
          We use the following third-party services that may set cookies on your device:
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">5.1. Razorpay</h3>
        <p>
          Our payment gateway provider (Razorpay) may set cookies to process payments securely. These cookies are essential for payment functionality.
        </p>
        <p>
          <strong>Privacy Policy:</strong> <a href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700 underline">Razorpay Privacy Policy</a>
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">5.2. Sentry</h3>
        <p>
          We use Sentry for error tracking and monitoring. Sentry may set cookies to track errors and improve platform stability.
        </p>
        <p>
          <strong>Privacy Policy:</strong> <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700 underline">Sentry Privacy Policy</a>
        </p>

        <p className="mt-4">
          <strong>Note:</strong> We do not use cookies for advertising or behavioral tracking for advertising purposes. We do not sell your data to third parties for advertising.
        </p>
      </PolicySection>

      <PolicySection id="managing-cookies" title="6. Managing Cookies">
        <p>
          You have control over cookies. You can manage cookies through your browser settings:
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.1. Browser Settings</h3>
        <p>
          Most browsers allow you to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>View and delete cookies</li>
          <li>Block all cookies</li>
          <li>Block third-party cookies</li>
          <li>Allow cookies only from specific websites</li>
          <li>Set notifications when cookies are set</li>
        </ul>
        <p className="mt-3">
          <strong>Browser-Specific Instructions:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
          <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
          <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
          <li><strong>Edge:</strong> Settings → Privacy, search, and services → Cookies and site permissions</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.2. Impact of Disabling Cookies</h3>
        <p>
          <strong>Please note that disabling cookies may affect the functionality of our services:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>You may not be able to log in or maintain your session</li>
          <li>Your preferences may not be saved</li>
          <li>Some features may not work properly</li>
          <li>Payment processing may be affected</li>
        </ul>
        <p className="mt-4">
          <strong>Essential cookies are necessary for our platform to function.</strong> If you disable essential cookies, you may not be able to use certain features of our services.
        </p>
      </PolicySection>

      <PolicySection id="other-tracking" title="7. Other Tracking Technologies">
        <p>
          In addition to cookies, we may use other tracking technologies:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Local Storage:</strong> To store data locally on your device (e.g., anonymous_id, user preferences)</li>
          <li><strong>Session Storage:</strong> To store temporary data for your current session (e.g., user_id, analytics results)</li>
          <li><strong>Web Beacons:</strong> Small images embedded in emails or web pages to track engagement</li>
        </ul>
        <p className="mt-4">
          These technologies serve similar purposes to cookies and can be managed through your browser settings.
        </p>
      </PolicySection>

      <PolicySection id="updates" title="8. Updates to This Cookie Policy">
        <p>
          We may update this Cookie Policy from time to time to reflect changes in our practices, technology, or legal requirements. We will notify you of any material changes by:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Posting the updated policy on our website with a new "Last Updated" date</li>
          <li>Displaying a prominent notice on our platform</li>
        </ul>
        <p className="mt-4">
          Your continued use of our services after the effective date of the updated policy constitutes your acceptance of the changes.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="9. Contact Us">
        <p>
          If you have any questions about this Cookie Policy, please contact us:
        </p>
        <div className="bg-white border border-neutral-200 rounded-lg p-4 sm:p-6 mt-4">
          <p><strong>Mentark</strong></p>
          <p>Email: connect@mentark.com</p>
          <p>Website: https://mentark.com</p>
          <p>Address: Ambad, Jalna Maharashtra, INDIA PIN code 431204</p>
        </div>
      </PolicySection>
    </PolicyLayout>
  );
}
