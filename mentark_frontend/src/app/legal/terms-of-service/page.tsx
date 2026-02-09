import PolicyLayout from "@/components/legal/PolicyLayout";
import PolicySection from "@/components/legal/PolicySection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Mentark",
  description: "Mentark's Terms of Service - Understand the rules and conditions for using our career analytics platform.",
  robots: "index, follow",
};

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "services", title: "Description of Services" },
  { id: "eligibility", title: "Eligibility and Account" },
  { id: "user-responsibilities", title: "User Responsibilities" },
  { id: "prohibited-activities", title: "Prohibited Activities" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "payment-terms", title: "Payment Terms" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "limitation-liability", title: "Limitation of Liability" },
  { id: "termination", title: "Termination" },
  { id: "modifications", title: "Modifications to Terms" },
  { id: "governing-law", title: "Governing Law" },
  { id: "contact", title: "Contact Us" },
];

const relatedPolicies = [
  { title: "Privacy Policy", href: "/legal/privacy-policy" },
  { title: "Refund Policy", href: "/legal/refund-policy" },
  { title: "Disclaimer", href: "/legal/disclaimer" },
];

export default function TermsOfServicePage() {
  return (
    <PolicyLayout
      title="Terms of Service"
      lastUpdated="January 19, 2026"
      tableOfContents={tableOfContents}
      relatedPolicies={relatedPolicies}
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          Welcome to Mentark ("we," "our," "us," or "the Platform"). These Terms of Service ("Terms") govern your access to and use of our career analytics and diagnostic platform, including our website, mobile applications, and related services (collectively, the "Services").
        </p>
        <p>
          By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Services.
        </p>
        <p>
          These Terms are governed by the laws of India and are subject to the jurisdiction of Indian courts.
        </p>
      </PolicySection>

      <PolicySection id="acceptance" title="2. Acceptance of Terms">
        <p>
          By accessing, browsing, or using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you are using our Services on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms.
        </p>
        <p>
          If you do not agree to these Terms, you must immediately stop using our Services.
        </p>
      </PolicySection>

      <PolicySection id="services" title="3. Description of Services">
        <p>
          Mentark provides career analytics and diagnostic services for students, including:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Diagnostic Assessments:</strong> Psychometric and academic diagnostic tests for JEE and NEET preparation</li>
          <li><strong>Career Analytics:</strong> Analytics dashboards and insights for graduate students across various degree programs</li>
          <li><strong>Career Path Simulations:</strong> AI-powered career path recommendations and simulations</li>
          <li><strong>Academic Indices:</strong> Computation of academic strength, cognitive blueprint, and other analytical metrics</li>
          <li><strong>Personalized Insights:</strong> AI-generated descriptions and explanations based on your profile</li>
        </ul>
        <p className="mt-4">
          We reserve the right to modify, suspend, or discontinue any part of our Services at any time, with or without notice. We are not liable to you or any third party for any modification, suspension, or discontinuation of our Services.
        </p>
      </PolicySection>

      <PolicySection id="eligibility" title="4. Eligibility and Account">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">4.1. Age Requirement</h3>
        <p>
          Our Services are designed for students aged 17-22 years. If you are below 18 years of age, you must obtain parental or lawful guardian consent before using our Services.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">4.2. Account Registration</h3>
        <p>
          You may use our Services with or without creating an account. If you choose to create an account, you agree to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Provide accurate, current, and complete information</li>
          <li>Maintain and update your information to keep it accurate</li>
          <li>Maintain the security of your account credentials</li>
          <li>Accept responsibility for all activities that occur under your account</li>
          <li>Notify us immediately of any unauthorized use of your account</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">4.3. Account Termination</h3>
        <p>
          We reserve the right to suspend or terminate your account if you violate these Terms or engage in any fraudulent, abusive, or illegal activity.
        </p>
      </PolicySection>

      <PolicySection id="user-responsibilities" title="5. User Responsibilities">
        <p>You are responsible for:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Providing accurate and truthful information in diagnostic assessments and profile creation</li>
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>Using our Services in compliance with all applicable laws and regulations</li>
          <li>Not sharing your account with others or allowing unauthorized access</li>
          <li>Respecting the intellectual property rights of Mentark and third parties</li>
          <li>Not using our Services for any illegal or unauthorized purpose</li>
        </ul>
      </PolicySection>

      <PolicySection id="prohibited-activities" title="6. Prohibited Activities">
        <p>You agree not to:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Use our Services to violate any applicable law or regulation</li>
          <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity</li>
          <li>Interfere with or disrupt the operation of our Services or servers</li>
          <li>Attempt to gain unauthorized access to our Services, accounts, or systems</li>
          <li>Use automated systems (bots, scrapers) to access our Services without permission</li>
          <li>Reverse engineer, decompile, or disassemble any part of our Services</li>
          <li>Remove or alter any copyright, trademark, or other proprietary notices</li>
          <li>Use our Services to transmit any malicious code, viruses, or harmful data</li>
          <li>Collect or harvest information about other users without their consent</li>
          <li>Use our Services for commercial purposes without our written permission</li>
        </ul>
        <p className="mt-4">
          Violation of these prohibitions may result in immediate termination of your account and legal action.
        </p>
      </PolicySection>

      <PolicySection id="intellectual-property" title="7. Intellectual Property">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.1. Our Intellectual Property</h3>
        <p>
          All content, features, functionality, and intellectual property on our Services, including but not limited to text, graphics, logos, icons, images, audio clips, software, algorithms, and compilations, are owned by Mentark or our licensors and are protected by Indian and international copyright, trademark, and other intellectual property laws.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.2. Limited License</h3>
        <p>
          We grant you a limited, non-exclusive, non-transferable, revocable license to access and use our Services for your personal, non-commercial use, subject to these Terms.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.3. Your Content</h3>
        <p>
          You retain ownership of any content you submit to our Services (such as responses to diagnostic questions). By submitting content, you grant us a worldwide, royalty-free, perpetual, irrevocable, non-exclusive license to use, reproduce, modify, adapt, publish, and distribute your content for the purpose of providing and improving our Services.
        </p>
      </PolicySection>

      <PolicySection id="payment-terms" title="8. Payment Terms">
        <p>
          Some features of our Services may require payment. When you make a payment:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Payments are processed securely through Razorpay, a payment gateway authorized by the Reserve Bank of India</li>
          <li>All prices are displayed in Indian Rupees (INR) and are inclusive of applicable taxes</li>
          <li>You agree to provide accurate payment information</li>
          <li>You authorize us to charge your payment method for the amount specified</li>
          <li>Refunds are subject to our Refund Policy (see <a href="/legal/refund-policy" className="text-indigo-600 hover:text-indigo-700 underline">Refund Policy</a>)</li>
        </ul>
        <p className="mt-4">
          We reserve the right to change our pricing at any time. Price changes will not affect purchases already completed.
        </p>
      </PolicySection>

      <PolicySection id="disclaimers" title="9. Disclaimers">
        <p>
          <strong>Our Services are provided "as is" and "as available" without warranties of any kind, either express or implied.</strong>
        </p>
        <p>We do not warrant that:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Our Services will be uninterrupted, secure, or error-free</li>
          <li>Any defects or errors will be corrected</li>
          <li>Our Services are free of viruses or other harmful components</li>
          <li>The results obtained from using our Services will be accurate or reliable</li>
        </ul>
        <p className="mt-4">
          Our analytics, insights, and recommendations are <strong>informational and advisory in nature</strong>. They are not guarantees of future outcomes, career success, or exam performance. You should use our Services as one of many tools in your decision-making process, not as the sole basis for important life decisions.
        </p>
        <p>
          For more details, please refer to our <a href="/legal/disclaimer" className="text-indigo-600 hover:text-indigo-700 underline">Disclaimer</a>.
        </p>
      </PolicySection>

      <PolicySection id="limitation-liability" title="10. Limitation of Liability">
        <p>
          To the maximum extent permitted by applicable law, Mentark, its directors, officers, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Loss of profits, revenue, data, or business opportunities</li>
          <li>Damages arising from your use or inability to use our Services</li>
          <li>Damages arising from decisions made based on our analytics or recommendations</li>
          <li>Damages arising from unauthorized access to or alteration of your data</li>
        </ul>
        <p className="mt-4">
          Our total liability to you for any claims arising from or related to our Services shall not exceed the amount you paid to us in the 12 months preceding the claim, or ₹1,000 (One Thousand Rupees), whichever is greater.
        </p>
        <p>
          Nothing in these Terms excludes or limits our liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded or limited under applicable law.
        </p>
      </PolicySection>

      <PolicySection id="termination" title="11. Termination">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">11.1. Termination by You</h3>
        <p>
          You may stop using our Services at any time. You may also request deletion of your account and data by contacting us at <strong>connect@mentark.com</strong>.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">11.2. Termination by Us</h3>
        <p>
          We may suspend or terminate your access to our Services immediately, without prior notice, if:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>You violate these Terms</li>
          <li>You engage in fraudulent, abusive, or illegal activity</li>
          <li>We are required to do so by law</li>
          <li>We discontinue or modify our Services</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">11.3. Effect of Termination</h3>
        <p>
          Upon termination, your right to use our Services will immediately cease. We may delete your account and data in accordance with our Privacy Policy and data retention policies.
        </p>
      </PolicySection>

      <PolicySection id="modifications" title="12. Modifications to Terms">
        <p>
          We reserve the right to modify these Terms at any time. We will notify you of material changes by:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Posting the updated Terms on our website with a new "Last Updated" date</li>
          <li>Sending an email notification to registered users</li>
          <li>Displaying a prominent notice on our platform</li>
        </ul>
        <p className="mt-4">
          Your continued use of our Services after the effective date of the updated Terms constitutes your acceptance of the changes. If you do not agree to the modified Terms, you must stop using our Services.
        </p>
      </PolicySection>

      <PolicySection id="governing-law" title="13. Governing Law and Dispute Resolution">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">13.1. Governing Law</h3>
        <p>
          These Terms are governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">13.2. Jurisdiction</h3>
        <p>
          Any disputes arising from or related to these Terms or our Services shall be subject to the exclusive jurisdiction of the courts in [Your City, State], India.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">13.3. Dispute Resolution</h3>
        <p>
          In the event of any dispute, we encourage you to first contact us at <strong>connect@mentark.com</strong> to attempt to resolve the matter amicably. If the dispute cannot be resolved through direct communication, it shall be resolved through arbitration in accordance with the Arbitration and Conciliation Act, 2015, or through the appropriate consumer forum as per the Consumer Protection Act, 2019.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="14. Contact Us">
        <p>
          If you have any questions about these Terms, please contact us:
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
