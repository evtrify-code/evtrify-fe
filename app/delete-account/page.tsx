import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Delete your Evtrify account and data | Evtrify",
  description: "Learn how to delete your Evtrify account and personal data, what data is retained, and how to contact Evtrify Limited.",
};

const headingClass = "text-[22px] md:text-[24px] font-medium leading-snug";
const linkClass = "text-green-card underline underline-offset-4 hover:text-green-dark break-words";

export default function DeleteAccountPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-360 flex-1 px-4 py-12 md:px-25 md:py-16">
        <article className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-[32px] font-semibold leading-[1.3] md:text-[48px]">
            Delete your Evtrify account and data
          </h1>
          <p className="mb-8 text-base leading-relaxed md:text-lg">
            This page explains how to delete your Evtrify account and the personal data linked to it. The Evtrify app is published by Evtrify Limited.
          </p>
          <div className="space-y-8 rounded-[20px] border border-[#d6d6d6] bg-white px-5 py-8 text-base leading-relaxed sm:px-8 md:px-10 md:py-10">
            <section aria-labelledby="in-app">
              <h2 id="in-app" className={headingClass}>Option 1: Delete in the app</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-6">
                <li>Open the Evtrify app and sign in.</li>
                <li>Go to Profile, then Settings, then Delete account.</li>
                <li>Confirm the deletion.</li>
              </ol>
            </section>
            <section aria-labelledby="email-request">
              <h2 id="email-request" className={headingClass}>Option 2: Request deletion by email</h2>
              <p className="mt-3">
                Send an email to <a className={linkClass} href="mailto:privacy@evtrify.com?subject=Delete%20my%20account">privacy@evtrify.com</a> from the email address or phone number registered on your account, with the subject &quot;Delete my account&quot;. Include your full name and the registered phone number. We will confirm your request within 7 days.
              </p>
            </section>
            <section aria-labelledby="what-happens">
              <h2 id="what-happens" className={headingClass}>What happens next</h2>
              <p className="mt-3">Your account and personal data will be deleted or anonymised within 30 days of your request.</p>
              <p className="mt-4"><strong className="font-medium">Data we delete:</strong> your profile (name, phone number, email), vehicle details, saved preferences, marketing preferences, location data tied to your account, and support messages (after the retention period below).</p>
              <h3 className="mt-4 font-medium">Data we may keep:</h3>
              <ul className="mt-2 list-disc space-y-2 pl-6">
                <li>Booking and payment transaction records, for up to 6 years, to meet tax, audit and legal obligations.</li>
                <li>Support messages, for up to 24 months after the case is closed.</li>
                <li>Crash and diagnostic logs, for up to 12 months. These are not linked to your identity once your account is deleted.</li>
              </ul>
            </section>
            <section aria-labelledby="partial-deletion">
              <h2 id="partial-deletion" className={headingClass}>Delete some data without closing your account</h2>
              <p className="mt-3">You can ask us to delete specific data, such as location history or marketing preferences, by emailing <a href="mailto:privacy@evtrify.com" className={linkClass}>privacy@evtrify.com</a>.</p>
            </section>
            <section aria-labelledby="questions">
              <h2 id="questions" className={headingClass}>Questions</h2>
              <p className="mt-3">Contact Evtrify Limited at <a href="mailto:privacy@evtrify.com" className={linkClass}>privacy@evtrify.com</a>. Read our full <a href="https://evtrify.com/privacy" className={linkClass}>Privacy Policy</a>.</p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
