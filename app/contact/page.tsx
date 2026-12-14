import type { Metadata } from "next";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import SignupForm from "@/components/SignupForm";
import FeedbackForm from "@/components/FeedbackForm";
import { site } from "@/content";
import { pageFonts } from "@/lib/pageFonts";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: `Contact — ${site.name}`,
  description: "Contact the team, join the mailing list, and find our social channels.",
};

export default function Contact() {
  return (
    <main className={`flex flex-1 flex-col ${pageFonts}`}>
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
            Contact
          </h1>
        </header>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex min-w-0 flex-col gap-10">
            <section aria-label="Email and social media">
              <a href={`mailto:${site.contactEmail}`} className="block break-words text-[clamp(1rem,3.4vw,1.75rem)] font-medium tracking-tight underline-offset-4 hover:underline">
                {site.contactEmail}
              </a>
              <SocialLinks />
            </section>

            <section id="mailing-list" aria-labelledby="mailing-heading">
              <h2 id="mailing-heading" className="text-2xl font-medium tracking-tight">Mailing list</h2>
              <p className="mt-3 mb-5 max-w-md leading-relaxed text-muted">
                New explainers, demos, and videos, sent to your inbox.
              </p>
              <SignupForm />
            </section>
          </div>
          <section aria-labelledby="feedback-heading" className="min-w-0">
            <h2 id="feedback-heading" className="mb-6 text-2xl font-medium tracking-tight">Feedback</h2>
            <FeedbackForm />
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
