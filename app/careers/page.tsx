import { applicationUrl, roles, site } from "@/content";
import { slugify } from "@/lib/slugify";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { pageFonts } from "@/lib/pageFonts";

const description = "Apply to AI Said Simply as a Writer or Video Creator.";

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
              <h2 id={`${id}-heading`} className="text-3xl font-medium tracking-tight">
                {role.title}
              </h2>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a
                  href={applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-5 py-3 text-sm font-medium text-cream transition-opacity duration-150 ease-out hover:opacity-90"
                >
                  Apply on Fillout
                </a>
                <a
                  href={role.description}
                  aria-label={`Read the job description for ${role.title}`}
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
      </div>
      <Footer />
    </main>
  );
}
