import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Evtrify",
  description: "How Evtrify Limited collects, uses, shares and protects personal data across its website and EV mobility app.",
};

const sections = [
  {
    title: "1. Who we are",
    paragraphs: [
      "Evtrify Limited (Evtrify, we, us or our) is responsible for personal data processed through the Evtrify website, mobile app and related services. Our platform connects drivers, fleet users and EV service providers with charging stations and other EV mobility services. This policy applies when you visit our website, register for early access, use the app or contact us.",
    ],
  },
  {
    title: "2. Personal data we collect",
    items: [
      "Account and profile: name, email address, phone number, account credentials, user role, profile photo if supplied, and preferences.",
      "Vehicle and service information: vehicle details, charging requirements, station details, bookings, reservations, queue activity, charging sessions, receipts, ratings and service history, as applicable to your role.",
      "Location: the city or area you enter and, when you grant location permission, device location used to find nearby stations, plan navigation or support an active booking. You can change location permissions in your device settings.",
      "Payments: wallet activity, transaction references, amounts, payment status and payout information where relevant. Payment details submitted directly to a payment provider are handled under its own privacy practices.",
      "Communications: support enquiries, dispute reports, feedback, attachments you choose to submit and notification or marketing preferences.",
      "Technical information: device and app information, IP address, security events, crash reports and diagnostic logs.",
      "Website early access: name, email, phone number, city or state, user type and whether you wish to receive rollout notifications. The website sends this form to Google Forms.",
    ],
  },
  {
    title: "3. How and why we use personal data",
    items: [
      "Provide our services: register and verify accounts, manage profiles and vehicles, find stations, process reservations, manage charging sessions, payments, receipts and payouts. We rely on performance of a contract or steps requested before entering one.",
      "Keep the platform safe and reliable: authenticate users, prevent abuse and fraud, troubleshoot errors, resolve disputes and improve performance. We rely on legitimate interests where these are not overridden by your rights, or legal obligations where applicable.",
      "Meet legal, tax, accounting and regulatory obligations, retain required records and respond to lawful requests. We rely on applicable legal obligations.",
      "Send optional marketing and rollout updates when you have consented, and use optional permissions when required. You may withdraw consent at any time without affecting earlier lawful processing. Service and security messages may still be necessary.",
    ],
  },
  {
    title: "4. Permissions, cookies and device controls",
    paragraphs: [
      "The app may request location, notifications and access to selected photos or the camera when relevant to a feature. You can manage permissions through your device settings; declining a permission may limit the related feature. Push notifications may use device tokens to deliver service updates.",
      "The website and app may use necessary storage, session information and technical logs to operate securely. Browser or device settings allow you to manage stored information. Where non-essential cookies or similar technologies require consent, we will request it before using them.",
    ],
  },
  {
    title: "5. When we share data",
    paragraphs: [
      "We share information only as needed for the purposes described in this policy, including with service providers that support hosting, communications, maps, payments, diagnostics and form submissions; charging station operators or other service partners involved in your requested service; and authorities when disclosure is legally required.",
      "Partners may receive booking, session or contact information necessary to fulfil a service. Payment processing may involve Paystack or other payment providers used for the relevant transaction. Early-access submissions are processed through Google Forms. Providers acting on their own behalf may have separate privacy notices.",
    ],
  },
  {
    title: "6. International transfers and security",
    paragraphs: [
      "Some service providers may process information outside Nigeria. Where international transfers occur, we use an applicable lawful transfer mechanism and appropriate safeguards under the Nigeria Data Protection Act 2023.",
      "We take reasonable technical and organisational measures to protect personal data against unauthorised access, loss, alteration and disclosure. No online service can guarantee absolute security. Please protect your account credentials and contact us if you suspect misuse.",
    ],
  },
  {
    title: "7. How long we keep data",
    paragraphs: [
      "We keep personal data for as long as necessary to provide the service, meet legal obligations and resolve disputes. Following an account deletion request, we delete or anonymise account data within 30 days, subject to the retention exceptions below.",
    ],
    items: [
      "Booking and payment transaction records: up to 6 years for tax, audit and legal obligations.",
      "Support messages: up to 24 months after the case is closed.",
      "Crash and diagnostic logs: up to 12 months; these are not linked to your identity once your account is deleted.",
      "Website enquiries and early-access records: only for as long as reasonably necessary to respond, administer early access or meet applicable obligations.",
    ],
  },
  {
    title: "8. Your privacy rights",
    paragraphs: [
      "Under the Nigeria Data Protection Act 2023, and subject to applicable conditions and exceptions, you may request access to your personal data, correction, deletion, restriction of processing or portability; object to processing including direct marketing; withdraw consent; and request safeguards regarding solely automated decisions with significant effects.",
      "Contact us to exercise these rights. We may need to verify your identity before acting on a request. You may also lodge a complaint with the Nigeria Data Protection Commission.",
    ],
  },
  {
    title: "9. Children and third-party services",
    paragraphs: [
      "Our services are intended for users who can lawfully use them. Where we process personal data of children or persons who cannot legally consent, we will apply the safeguards required by applicable law, including parental or guardian consent where required.",
      "External websites and services have their own privacy practices. Review their notices before providing personal information.",
    ],
  },
  {
    title: "10. Changes to this policy",
    paragraphs: [
      "We may update this policy as our services or legal obligations change. We will publish updates here and provide further notice where required by law.",
    ],
  },
];

const linkClass = "text-green-card underline underline-offset-4 hover:text-green-dark break-words";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-360 flex-1 px-4 py-12 md:px-25 md:py-16">
        <article className="mx-auto max-w-3xl">
          <h1 className="mb-3 text-[32px] font-semibold leading-[1.3] md:text-[48px]">Privacy Policy</h1>
          <p className="mb-6 text-sm text-foreground">Last updated: 28 November 2026</p>
          <p className="mb-8 text-base leading-relaxed md:text-lg">
            Your privacy matters to us. This policy explains how Evtrify Limited handles personal data when you use our website and EV mobility services, and the choices available to you.
          </p>
          <div className="space-y-8 rounded-[20px] border border-[#d6d6d6] bg-white px-5 py-8 text-base leading-relaxed sm:px-8 md:px-10 md:py-10">
            {sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-[22px] md:text-[24px] font-medium leading-snug">{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <section className="space-y-3">
              <h2 className="text-[22px] md:text-[24px] font-medium leading-snug">11. Account deletion and contact</h2>
              <p>You can request deletion of your account or specific data. We confirm account deletion requests within 7 days. See our <Link href="/delete-account" className={linkClass}>account deletion instructions</Link> for the full process.</p>
              <p>For privacy questions and rights requests, contact Evtrify Limited at <a href="mailto:privacy@evtrify.com" className={linkClass}>privacy@evtrify.com</a>. You can also contact the <a href="https://ndpc.gov.ng/" className={linkClass}>Nigeria Data Protection Commission</a>.</p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
