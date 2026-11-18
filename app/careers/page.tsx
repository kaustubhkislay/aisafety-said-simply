import { roles, site } from "@/content";
import { slugify } from "@/lib/slugify";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FormsEmbed from "@/components/FormsEmbed";
import { pageFonts } from "@/lib/pageFonts";

const description =
  "Help people understand AI safety. Volunteer with AI Said Simply as a Short Video Creator or Explainer Writer.";

export const metadata: Metadata = {
  title: `Get Involved — ${site.name}`,
  description,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: `Get Involved — ${site.name}`,
    description,
    url: "/careers",
    images: ["/opengraph-image.png"],
  },
};

export default function Careers() {
  return (
    <main className={`flex flex-1 flex-col ${pageFonts}`}>
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
            Get Involved
          </h1>
        </header>

        {roles.map((role) => {
          const id = slugify(role.title);
          return (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="mt-12 max-w-2xl sm:mt-16">
              <span className="section-index text-muted">Open role</span>
              <h2 id={`${id}-heading`} className="text-3xl font-medium tracking-tight">
                {role.title}
              </h2>
              {role.terms && (
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.06em] text-hero-orange">{role.terms}</p>
              )}
              <p className="mt-5 leading-relaxed text-muted">{role.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={role.apply}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-5 py-3 text-sm font-medium text-cream transition-opacity duration-150 ease-out hover:opacity-90"
                >
                  Apply for this role
                </a>
                <a
                  href={role.description}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink underline underline-offset-4 hover:opacity-75"
                >
                  Read the job description
                </a>
              </div>
            </section>
          );
        })}

        <section
          id="join-team"
          aria-label="Expression of interest"
          className="mt-16 max-w-2xl sm:mt-20"
        >
          <span className="section-index text-muted">Expression of interest</span>
          <FormsEmbed />
        </section>
      </div>
      <Footer />
    </main>
  );
}
