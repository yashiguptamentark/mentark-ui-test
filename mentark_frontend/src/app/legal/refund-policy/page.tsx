import PolicyLayout from "@/components/legal/PolicyLayout";
import PolicySection from "@/components/legal/PolicySection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | Mentark",
  description: "Mentark's Refund Policy - Learn about our refund eligibility, process, and timelines in compliance with Indian consumer protection laws.",
  robots: "index, follow",
};

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "refund-eligibility", title: "Refund Eligibility" },
  { id: "refund-process", title: "Refund Process" },
  { id: "refund-timelines", title: "Refund Timelines" },
  { id: "non-refundable", title: "Non-Refundable Situations" },
  { id: "payment-method", title: "Refund Payment Method" },
  { id: "cancellation", title: "Cancellation Policy" },
  { id: "disputes", title: "Disputes and Grievances" },
  { id: "contact", title: "Contact Us" },
];

const relatedPolicies = [
  { title: "Terms of Service", href: "/legal/terms-of-service" },
  { title: "Privacy Policy", href: "/legal/privacy-policy" },
];

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      title="Refund Policy"
      lastUpdated="January 19, 2026"
      tableOfContents={tableOfContents}
      relatedPolicies={relatedPolicies}
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          This Refund Policy ("Policy") governs refunds for payments made for Mentark's services. This Policy is drafted in compliance with the <strong>Consumer Protection Act, 2019</strong>, the <strong>Consumer Protection (E-Commerce) Rules, 2020</strong>, and the <strong>Reserve Bank of India (RBI) Guidelines on Payment Aggregators</strong>.
        </p>
        <p>
          By making a payment for our services, you agree to this Refund Policy. Please read this Policy carefully before making any payment.
        </p>
      </PolicySection>

      <PolicySection id="refund-eligibility" title="2. Refund Eligibility">
        <p>You are eligible for a refund in the following circumstances:</p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">2.1. Service Not Delivered</h3>
        <p>
          If you have paid for a service but have not received access to it due to a technical error on our part, you are eligible for a full refund.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">2.2. Service Defective or Not as Described</h3>
        <p>
          If the service you received is defective, significantly different from what was described, or does not function as advertised, you may be eligible for a refund. You must report the issue within 7 days of purchase.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">2.3. Duplicate Payment</h3>
        <p>
          If you have been charged twice for the same service due to a technical error, we will refund the duplicate payment.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">2.4. Unauthorized Transaction</h3>
        <p>
          If you believe a payment was made from your account without your authorization, please contact us immediately. We will investigate and process a refund if the transaction is confirmed to be unauthorized.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">2.5. Cancellation Within Cooling-Off Period</h3>
        <p>
          For certain services, you may cancel your purchase within 24 hours of payment and receive a full refund, provided you have not accessed or used the service. This cooling-off period applies only to services that have not been consumed.
        </p>
      </PolicySection>

      <PolicySection id="refund-process" title="3. Refund Process">
        <p>To request a refund, please follow these steps:</p>
        <ol className="list-decimal list-inside space-y-2 ml-4">
          <li><strong>Contact Us:</strong> Send an email to <strong>connect@mentark.com</strong> with the subject line "Refund Request"</li>
          <li><strong>Provide Details:</strong> Include the following information in your email:
            <ul className="list-disc list-inside space-y-1 ml-6 mt-2">
              <li>Your full name and email address</li>
              <li>Order ID or transaction ID (if available)</li>
              <li>Date of payment</li>
              <li>Amount paid</li>
              <li>Reason for refund request</li>
              <li>Payment method used (UPI, card, net banking, etc.)</li>
            </ul>
          </li>
          <li><strong>Verification:</strong> We will verify your request and may ask for additional information or documentation</li>
          <li><strong>Decision:</strong> We will notify you of our decision within 48 hours of receiving your request</li>
          <li><strong>Processing:</strong> If approved, we will process your refund within the timelines specified in Section 4</li>
        </ol>
        <p className="mt-4">
          <strong>Note:</strong> All refund requests are subject to verification and approval. We reserve the right to deny refund requests that do not meet our eligibility criteria or are fraudulent in nature.
        </p>
      </PolicySection>

      <PolicySection id="refund-timelines" title="4. Refund Timelines">
        <p>
          In compliance with the Consumer Protection Act, 2019 and RBI guidelines, we process refunds within the following timelines:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Refund Approval:</strong> We will acknowledge your refund request within 48 hours and notify you of our decision</li>
          <li><strong>Refund Processing:</strong> Once approved, refunds will be processed within <strong>14 days</strong> from the date of approval</li>
          <li><strong>Credit to Account:</strong> The refunded amount will be credited to your original payment method within 5-7 business days after processing, depending on your bank or payment provider</li>
        </ul>
        <p className="mt-4">
          <strong>Total Timeline:</strong> You should receive your refund within 21 days (14 days processing + 7 days bank processing) from the date of approval.
        </p>
        <p>
          If you do not receive your refund within this timeline, please contact us immediately at <strong>connect@mentark.com</strong>.
        </p>
      </PolicySection>

      <PolicySection id="non-refundable" title="5. Non-Refundable Situations">
        <p>Refunds will not be provided in the following situations:</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Service Already Consumed:</strong> If you have already accessed, used, or downloaded the service, no refund will be provided unless the service is defective or not as described</li>
          <li><strong>Change of Mind:</strong> Refunds will not be provided simply because you changed your mind after purchasing, except during the cooling-off period (if applicable)</li>
          <li><strong>Violation of Terms:</strong> If your account has been terminated due to violation of our Terms of Service, no refund will be provided</li>
          <li><strong>Fraudulent Activity:</strong> If we determine that your refund request is fraudulent or made in bad faith, no refund will be provided</li>
          <li><strong>Expired Services:</strong> Refunds will not be provided for services that have expired or are no longer valid</li>
          <li><strong>Third-Party Fees:</strong> Any fees charged by payment gateways, banks, or third-party processors are non-refundable</li>
        </ul>
        <p className="mt-4">
          <strong>Partial Refunds:</strong> In some cases, we may offer partial refunds based on the extent of service usage or other factors, at our sole discretion.
        </p>
      </PolicySection>

      <PolicySection id="payment-method" title="6. Refund Payment Method">
        <p>
          In compliance with RBI guidelines, refunds will be processed to the <strong>same payment method</strong> you used for the original transaction:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li><strong>Credit/Debit Cards:</strong> Refund will be credited to the same card used for payment</li>
          <li><strong>UPI:</strong> Refund will be credited to the same UPI ID used for payment</li>
          <li><strong>Net Banking:</strong> Refund will be credited to the same bank account used for payment</li>
          <li><strong>Wallets:</strong> Refund will be credited to the same wallet used for payment</li>
        </ul>
        <p className="mt-4">
          <strong>Important Notes:</strong>
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Refunds cannot be processed to a different payment method than the one used for the original transaction</li>
          <li>If your original payment method is no longer valid (e.g., card expired, account closed), please contact us immediately to arrange an alternative refund method</li>
          <li>Processing times may vary depending on your bank or payment provider</li>
        </ul>
      </PolicySection>

      <PolicySection id="cancellation" title="7. Cancellation Policy">
        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.1. Cancellation by You</h3>
        <p>
          You may cancel your purchase within 24 hours of payment, provided you have not accessed or used the service. Cancellation requests must be sent to <strong>connect@mentark.com</strong>.
        </p>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.2. Cancellation by Us</h3>
        <p>
          We reserve the right to cancel your order and provide a full refund if:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>We are unable to deliver the service due to technical issues</li>
          <li>The service is discontinued or no longer available</li>
          <li>We detect fraudulent activity or payment issues</li>
        </ul>

        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mt-4 sm:mt-6 mb-2 sm:mb-3">7.3. Cancellation Charges</h3>
        <p>
          In compliance with the Consumer Protection (E-Commerce) Rules, 2020, we will not impose cancellation charges unless the same charges would be borne by us if we cancel the order. Currently, we do not charge any cancellation fees for eligible refund requests.
        </p>
      </PolicySection>

      <PolicySection id="disputes" title="8. Disputes and Grievances">
        <p>
          If you are not satisfied with our refund decision or have a complaint, you can:
        </p>
        <ol className="list-decimal list-inside space-y-2 ml-4">
          <li><strong>Contact Our Grievance Officer:</strong> Email <strong>connect@mentark.com</strong> with your complaint. We will acknowledge your complaint within 48 hours and attempt to resolve it within 30 days.</li>
          <li><strong>Consumer Forum:</strong> If you are not satisfied with our response, you may file a complaint with the appropriate Consumer Disputes Redressal Commission under the Consumer Protection Act, 2019.</li>
          <li><strong>Payment Gateway Disputes:</strong> For payment-related disputes, you may also contact Razorpay's customer support or file a complaint with the Reserve Bank of India's Banking Ombudsman.</li>
        </ol>
        <p className="mt-4">
          <strong>Our Commitment:</strong> We are committed to resolving all legitimate refund requests fairly and promptly, in compliance with Indian consumer protection laws.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="9. Contact Us">
        <p>
          For refund requests, questions, or concerns about this Refund Policy, please contact us:
        </p>
        <div className="bg-white border border-neutral-200 rounded-lg p-4 sm:p-6 mt-4">
          <p><strong>Refund Requests:</strong></p>
          <p>Email: connect@mentark.com</p>
          <p>Response Time: Within 48 hours</p>
          <p className="mt-4"><strong>Grievance Officer:</strong></p>
          <p>Email: connect@mentark.com</p>
          <p>Response Time: Within 48 hours</p>
          <p>Resolution Time: Within 30 days</p>
          <p className="mt-4"><strong>General Support:</strong></p>
          <p>Email: connect@mentark.com</p>
          <p>Website: https://mentark.com</p>
          <p>Address: Ambad, Jalna Maharashtra, INDIA PIN code 431204</p>
        </div>
      </PolicySection>
    </PolicyLayout>
  );
}
