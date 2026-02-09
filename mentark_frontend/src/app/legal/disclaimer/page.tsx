import PolicyLayout from "@/components/legal/PolicyLayout";
import PolicySection from "@/components/legal/PolicySection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | Mentark",
  description: "Mentark's Disclaimer - Important information about the nature of our analytics and recommendations.",
  robots: "index, follow",
};

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "nature-of-services", title: "Nature of Services" },
  { id: "no-guarantees", title: "No Guarantees or Warranties" },
  { id: "informational-only", title: "Informational and Advisory Only" },
  { id: "individual-results", title: "Individual Results May Vary" },
  { id: "not-professional-advice", title: "Not Professional Advice" },
  { id: "third-party-content", title: "Third-Party Content and AI" },
  { id: "limitation-liability", title: "Limitation of Liability" },
  { id: "contact", title: "Contact Us" },
];

const relatedPolicies = [
  { title: "Terms of Service", href: "/legal/terms-of-service" },
  { title: "Privacy Policy", href: "/legal/privacy-policy" },
];

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Disclaimer"
      lastUpdated="January 19, 2026"
      tableOfContents={tableOfContents}
      relatedPolicies={relatedPolicies}
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          This Disclaimer ("Disclaimer") sets forth important information about the nature of Mentark's services, analytics, and recommendations. Please read this Disclaimer carefully before using our services.
        </p>
        <p>
          By using our services, you acknowledge that you have read, understood, and agree to this Disclaimer. If you do not agree with any part of this Disclaimer, please do not use our services.
        </p>
      </PolicySection>

      <PolicySection id="nature-of-services" title="2. Nature of Services">
        <p>
          Mentark provides career analytics, diagnostic assessments, and AI-powered insights for educational and informational purposes. Our services include:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Psychometric and academic diagnostic assessments</li>
          <li>Analytics dashboards with computed indices and scores</li>
          <li>Career path recommendations and simulations</li>
          <li>AI-generated descriptions and explanations</li>
          <li>Academic and cognitive analysis</li>
        </ul>
        <p className="mt-4">
          <strong>Our services are tools to assist you in making informed decisions, not definitive answers or guarantees of outcomes.</strong>
        </p>
      </PolicySection>

      <PolicySection id="no-guarantees" title="3. No Guarantees or Warranties">
        <p>
          <strong>Mentark does not guarantee, warrant, or represent that:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Our analytics, insights, or recommendations will lead to specific outcomes, career success, or exam performance</li>
          <li>Our diagnostic assessments will accurately predict your future performance or rank</li>
          <li>Our career path recommendations will result in employment, admission, or career advancement</li>
          <li>Our services will meet your specific requirements or expectations</li>
          <li>Our services will be uninterrupted, error-free, or free from defects</li>
          <li>Any information provided through our services is complete, accurate, or up-to-date</li>
        </ul>
        <p className="mt-4">
          <strong>All services are provided "as is" and "as available" without any warranties, express or implied.</strong>
        </p>
      </PolicySection>

      <PolicySection id="informational-only" title="4. Informational and Advisory Only">
        <p>
          <strong>Our analytics, insights, and recommendations are informational and advisory in nature only.</strong> They are based on:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Your responses to diagnostic questions</li>
          <li>Statistical models and algorithms</li>
          <li>Historical data and patterns</li>
          <li>AI-generated content based on processed analytics</li>
        </ul>
        <p className="mt-4">
          <strong>These are not:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Guarantees of future performance or outcomes</li>
          <li>Professional career counseling or guidance</li>
          <li>Educational or academic guarantees</li>
          <li>Predictions that will necessarily come true</li>
          <li>Substitutes for professional advice from qualified counselors, educators, or career advisors</li>
        </ul>
      </PolicySection>

      <PolicySection id="individual-results" title="5. Individual Results May Vary">
        <p>
          <strong>Results and outcomes vary significantly from person to person.</strong> Many factors beyond our control can influence your career path, academic performance, and life outcomes, including but not limited to:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Individual effort, dedication, and commitment</li>
          <li>External circumstances and opportunities</li>
          <li>Economic conditions and job market trends</li>
          <li>Personal circumstances and life events</li>
          <li>Changes in industry requirements and standards</li>
          <li>Educational institution policies and admission criteria</li>
          <li>Competition and market dynamics</li>
        </ul>
        <p className="mt-4">
          <strong>You should not rely solely on our services when making important life, career, or educational decisions.</strong> Use our services as one tool among many in your decision-making process.
        </p>
      </PolicySection>

      <PolicySection id="not-professional-advice" title="6. Not Professional Advice">
        <p>
          <strong>Our services do not constitute professional advice of any kind, including but not limited to:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Career counseling or guidance</li>
          <li>Educational counseling</li>
          <li>Psychological or psychiatric advice</li>
          <li>Financial or investment advice</li>
          <li>Legal advice</li>
          <li>Medical or health advice</li>
        </ul>
        <p className="mt-4">
          <strong>For professional advice, you should consult qualified professionals such as:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Licensed career counselors</li>
          <li>Educational consultants</li>
          <li>Academic advisors</li>
          <li>Mental health professionals</li>
          <li>Financial advisors</li>
          <li>Legal professionals</li>
        </ul>
      </PolicySection>

      <PolicySection id="third-party-content" title="7. Third-Party Content and AI-Generated Content">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.1. AI-Generated Content</h3>
        <p>
          Some content on our platform is generated using artificial intelligence (AI) services provided by third parties, including OpenAI, Google Gemini, and Perplexity. While we strive to ensure accuracy and quality:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>AI-generated content may contain errors, inaccuracies, or outdated information</li>
          <li>AI-generated content is based on training data and may not reflect current industry trends or requirements</li>
          <li>We do not guarantee the accuracy, completeness, or reliability of AI-generated content</li>
          <li>AI-generated content should be verified independently before making decisions based on it</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.2. Third-Party Services</h3>
        <p>
          Our services may integrate with or link to third-party services, websites, or resources. We are not responsible for:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>The content, accuracy, or availability of third-party services</li>
          <li>The privacy practices or data handling of third-party services</li>
          <li>Any damages or losses arising from your use of third-party services</li>
        </ul>
      </PolicySection>

      <PolicySection id="limitation-liability" title="8. Limitation of Liability">
        <p>
          <strong>To the maximum extent permitted by applicable law, Mentark, its directors, officers, employees, agents, and affiliates shall not be liable for:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Any decisions made based on our analytics, insights, or recommendations</li>
          <li>Any losses, damages, or negative consequences resulting from your use of our services</li>
          <li>Any career, academic, or life outcomes that differ from our analytics or recommendations</li>
          <li>Any errors, inaccuracies, or omissions in our services or content</li>
          <li>Any interruption, suspension, or termination of our services</li>
          <li>Any loss of data, profits, revenue, or business opportunities</li>
        </ul>
        <p className="mt-4">
          <strong>You acknowledge and agree that:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>You are solely responsible for your decisions and actions</li>
          <li>You will not hold Mentark liable for any outcomes resulting from your use of our services</li>
          <li>You will use our services at your own risk</li>
          <li>You will seek professional advice when making important life or career decisions</li>
        </ul>
        <p className="mt-4">
          Nothing in this Disclaimer excludes or limits our liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded or limited under applicable law.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="9. Contact Us">
        <p>
          If you have any questions about this Disclaimer, please contact us:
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
