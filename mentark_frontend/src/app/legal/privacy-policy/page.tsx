import PolicyLayout from "@/components/legal/PolicyLayout";
import PolicySection from "@/components/legal/PolicySection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Mentark",
  description: "Mentark's Privacy Policy - Learn how we collect, use, and protect your personal data in compliance with Indian data protection laws.",
  robots: "index, follow",
};

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "data-fiduciary", title: "Data Fiduciary Information" },
  { id: "data-collected", title: "Data We Collect" },
  { id: "purpose", title: "Purpose of Data Processing" },
  { id: "legal-basis", title: "Legal Basis for Processing" },
  { id: "data-sharing", title: "Data Sharing and Third Parties" },
  { id: "data-retention", title: "Data Retention" },
  { id: "data-security", title: "Data Security" },
  { id: "your-rights", title: "Your Rights" },
  { id: "children-data", title: "Children's Data" },
  { id: "cookies", title: "Cookies and Tracking" },
  { id: "cross-border", title: "Cross-Border Data Transfer" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "grievance", title: "Grievance Redressal" },
  { id: "contact", title: "Contact Us" },
];

const relatedPolicies = [
  { title: "Terms of Service", href: "/legal/terms-of-service" },
  { title: "Cookie Policy", href: "/legal/cookie-policy" },
  { title: "Refund Policy", href: "/legal/refund-policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      lastUpdated="January 19, 2026"
      tableOfContents={tableOfContents}
      relatedPolicies={relatedPolicies}
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          Welcome to Mentark ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our career analytics and diagnostic platform.
        </p>
        <p>
          This Privacy Policy is drafted in compliance with the <strong>Digital Personal Data Protection Act, 2023</strong> (DPDP Act), the <strong>Information Technology Act, 2000</strong> (as amended in 2008), and the <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>.
        </p>
        <p>
          By using our services, you consent to the collection and use of your personal data as described in this Privacy Policy. If you do not agree with this policy, please do not use our services.
        </p>
      </PolicySection>

      <PolicySection id="data-fiduciary" title="2. Data Fiduciary Information">
        <p>
          <strong>Name of Data Fiduciary:</strong> Mentark
        </p>
        <p>
          <strong>Contact Information:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Email: connect@mentark.com</li>
          <li>Website: https://mentark.com</li>
          <li>Address: Ambad, Jalna Maharashtra, INDIA PIN code 431204</li>
        </ul>
        <p>
          <strong>Grievance Officer:</strong> [Name of Grievance Officer]<br />
          Email: connect@mentark.com<br />
          Address: Ambad, Jalna Maharashtra, INDIA PIN code 431204
        </p>
      </PolicySection>

      <PolicySection id="data-collected" title="3. Data We Collect">
        <p>We collect the following categories of personal data:</p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.1. Personal Identification Information</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Full name</li>
          <li>Email address (optional, for registered users)</li>
          <li>Age (17-22 years)</li>
          <li>Gender (Male, Female, Other, Prefer not to say)</li>
          <li>City and State</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.2. Educational Information</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Educational institution name, city, state, and type</li>
          <li>Academic level (11th, 12th, Graduate)</li>
          <li>Degree type and specialization (for graduate students)</li>
          <li>Academic year (Y1, Y2, Y3, Y4)</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.3. Diagnostic and Assessment Data</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Responses to diagnostic questions (JEE/NEET preparation)</li>
          <li>Responses to career stimulation questions</li>
          <li>Analytics scores and indices</li>
          <li>Session data and timestamps</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.4. Technical and Usage Data</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Anonymous ID (browser fingerprint or generated identifier)</li>
          <li>Device information (browser type, operating system)</li>
          <li>IP address (anonymized where possible)</li>
          <li>Cookies and similar tracking technologies</li>
          <li>Usage patterns and interaction data</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">3.5. Payment Information</h3>
        <p>
          When you make payments through Razorpay, we do not store your payment card details. Payment information is processed securely by Razorpay in accordance with their privacy policy and RBI guidelines. We only receive transaction IDs and payment status.
        </p>
      </PolicySection>

      <PolicySection id="purpose" title="4. Purpose of Data Processing">
        <p>We process your personal data for the following purposes:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Service Delivery:</strong> To provide career analytics, diagnostic assessments, and personalized insights</li>
          <li><strong>Analytics and Reporting:</strong> To generate academic and cognitive indices, career path recommendations, and analytical dashboards</li>
          <li><strong>AI-Powered Descriptions:</strong> To generate personalized explanations and career path narratives using AI services (OpenAI, Google Gemini, Perplexity)</li>
          <li><strong>Account Management:</strong> To create and manage your user account, track your progress, and enable multi-attempt tracking</li>
          <li><strong>Payment Processing:</strong> To process payments for premium services through Razorpay</li>
          <li><strong>Service Improvement:</strong> To improve our algorithms, user experience, and service quality</li>
          <li><strong>Legal Compliance:</strong> To comply with applicable Indian laws and regulations</li>
          <li><strong>Security and Fraud Prevention:</strong> To protect our platform from fraud, abuse, and security threats</li>
        </ul>
      </PolicySection>

      <PolicySection id="legal-basis" title="5. Legal Basis for Processing">
        <p>
          We process your personal data based on the following legal grounds under the DPDP Act, 2023:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Consent:</strong> Your explicit, informed, and unambiguous consent to use our services</li>
          <li><strong>Legitimate Use:</strong> Processing necessary for providing the services you have requested</li>
          <li><strong>Legal Obligations:</strong> Compliance with applicable laws and regulations</li>
        </ul>
        <p className="mt-4">
          You have the right to withdraw your consent at any time. However, withdrawal of consent may affect your ability to use certain features of our services.
        </p>
      </PolicySection>

      <PolicySection id="data-sharing" title="6. Data Sharing and Third Parties">
        <p>We may share your personal data with the following third parties:</p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.1. AI Service Providers</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>OpenAI:</strong> For generating career path explanations and narrative content (data processed in accordance with OpenAI's privacy policy)</li>
          <li><strong>Google Gemini:</strong> For generating dashboard explanations and research tasks (data processed in accordance with Google's privacy policy)</li>
          <li><strong>Perplexity:</strong> For career research and industry information (data processed in accordance with Perplexity's privacy policy)</li>
        </ul>
        <p className="mt-3">
          <strong>Note:</strong> When we share data with AI providers, we only share processed analytics data and context, never raw personal responses or identifying information beyond what is necessary for the service.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.2. Payment Gateway</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Razorpay:</strong> For processing payments (payment data is handled by Razorpay in accordance with RBI guidelines and Razorpay's privacy policy)</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.3. Cloud Infrastructure</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Supabase:</strong> For database storage and backend services (data stored in secure, encrypted databases)</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.4. Error Tracking</h3>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Sentry:</strong> For error monitoring and debugging (only technical error data, no personal information)</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">6.5. Legal Requirements</h3>
        <p>
          We may disclose your data if required by law, court order, or government regulation, or to protect our rights, property, or safety, or that of our users.
        </p>

        <p className="mt-4">
          <strong>We do not sell your personal data to third parties.</strong> All third-party service providers are contractually bound to protect your data and use it only for the purposes we specify.
        </p>
      </PolicySection>

      <PolicySection id="data-retention" title="7. Data Retention">
        <p>
          We retain your personal data only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>User Profiles:</strong> Retained for the duration of your account and up to 3 years after account deletion request</li>
          <li><strong>Diagnostic Responses:</strong> Retained for 5 years for analytics and service improvement purposes</li>
          <li><strong>Analytics Data:</strong> Retained for 5 years for historical analysis and service enhancement</li>
          <li><strong>Payment Records:</strong> Retained for 7 years as required by Indian tax and accounting laws</li>
          <li><strong>Anonymous IDs:</strong> Retained for 1 year after last activity</li>
        </ul>
        <p className="mt-4">
          Upon expiration of the retention period, we will securely delete or anonymize your personal data in accordance with our data deletion procedures.
        </p>
      </PolicySection>

      <PolicySection id="data-security" title="8. Data Security">
        <p>
          We implement reasonable security practices and procedures to protect your personal data from unauthorized access, disclosure, alteration, or destruction, in compliance with the IT Act, 2000 and DPDP Act, 2023.
        </p>
        <p>Our security measures include:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Encryption of data in transit (HTTPS/TLS) and at rest</li>
          <li>Secure authentication and access controls</li>
          <li>Regular security audits and vulnerability assessments</li>
          <li>Employee training on data protection and privacy</li>
          <li>Secure cloud infrastructure with industry-standard safeguards</li>
          <li>Regular backups and disaster recovery procedures</li>
        </ul>
        <p className="mt-4">
          Despite our efforts, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
        </p>
      </PolicySection>

      <PolicySection id="your-rights" title="9. Your Rights">
        <p>
          Under the DPDP Act, 2023, you have the following rights regarding your personal data:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Right to Access:</strong> You can request a copy of your personal data that we hold</li>
          <li><strong>Right to Correction:</strong> You can request correction of inaccurate or incomplete data</li>
          <li><strong>Right to Erasure:</strong> You can request deletion of your personal data, subject to legal retention requirements</li>
          <li><strong>Right to Withdraw Consent:</strong> You can withdraw your consent at any time</li>
          <li><strong>Right to Grievance Redressal:</strong> You can file a complaint with us or the Data Protection Board</li>
          <li><strong>Right to Nominate:</strong> You can nominate someone to exercise your rights in case of death or incapacity</li>
        </ul>
        <p className="mt-4">
          To exercise any of these rights, please contact us at <strong>connect@mentark.com</strong> or use our grievance redressal mechanism. We will respond to your request within 30 days.
        </p>
      </PolicySection>

      <PolicySection id="children-data" title="10. Children's Data">
        <p>
          Our services are designed for students aged 17-22 years. For users below 18 years of age, we require parental or lawful guardian consent before processing personal data.
        </p>
        <p>
          We do not engage in behavioral monitoring or targeted advertising directed at minors. We take special care to protect the privacy and security of children's data.
        </p>
        <p className="mt-4">
          If you are a parent or guardian and believe your child has provided us with personal data without your consent, please contact us immediately at <strong>connect@mentark.com</strong>.
        </p>
      </PolicySection>

      <PolicySection id="cookies" title="11. Cookies and Tracking">
        <p>
          We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and improve our services. For detailed information about our cookie practices, please refer to our <a href="/legal/cookie-policy" className="text-indigo-600 hover:text-indigo-700 underline">Cookie Policy</a>.
        </p>
        <p className="mt-4">
          You can control cookies through your browser settings. However, disabling cookies may affect the functionality of our services.
        </p>
      </PolicySection>

      <PolicySection id="cross-border" title="12. Cross-Border Data Transfer">
        <p>
          Some of our third-party service providers (such as OpenAI, Google, and Perplexity) may process your data outside India. When we transfer data outside India, we ensure that:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>The transfer is necessary for providing the services you have requested</li>
          <li>The recipient has adequate data protection measures in place</li>
          <li>We have contractual agreements requiring the recipient to protect your data</li>
        </ul>
        <p className="mt-4">
          By using our services, you consent to such cross-border transfers as necessary for service delivery.
        </p>
      </PolicySection>

      <PolicySection id="changes" title="13. Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Posting the updated policy on our website with a new "Last Updated" date</li>
          <li>Sending an email notification to registered users (if you have provided an email address)</li>
          <li>Displaying a prominent notice on our platform</li>
        </ul>
        <p className="mt-4">
          Your continued use of our services after the effective date of the updated policy constitutes your acceptance of the changes.
        </p>
      </PolicySection>

      <PolicySection id="grievance" title="14. Grievance Redressal">
        <p>
          If you have any concerns, complaints, or questions about this Privacy Policy or our data practices, you can contact us:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Email:</strong> connect@mentark.com</li>
          <li><strong>Response Time:</strong> We will acknowledge your grievance within 48 hours and resolve it within 30 days</li>
        </ul>
        <p className="mt-4">
          If you are not satisfied with our response, you have the right to file a complaint with the <strong>Data Protection Board of India</strong> as per the DPDP Act, 2023.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="15. Contact Us">
        <p>
          For any questions, requests, or concerns regarding this Privacy Policy or our data practices, please contact:
        </p>
        <div className="bg-white border border-neutral-200 rounded-lg p-4 sm:p-6 mt-4">
          <p><strong>Mentark</strong></p>
          <p>Email: connect@mentark.com</p>
          <p>Grievance Officer: connect@mentark.com</p>
          <p>Website: https://mentark.com</p>
          <p>Address: Ambad, Jalna Maharashtra, INDIA PIN code 431204</p>
        </div>
      </PolicySection>
    </PolicyLayout>
  );
}
