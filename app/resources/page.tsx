import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { site } from "@/content";
import { ResourceList } from "@/components/Resources";
import { pageFonts } from "@/lib/pageFonts";

const description =
  "Watch our video on eight ways to get involved in AI safety. Explore the Career Map, media guide, and U.S. policy resources.";

export const metadata: Metadata = {
  title: `Resources — ${site.name}`,
  description,
  alternates: { canonical: "/resources" },
  openGraph: {
    title: `Resources — ${site.name}`,
    description,
    url: "/resources",
    images: ["/opengraph-image.png"],
  },
};

export default function Resources() {
  return (
    <main className={`flex flex-1 flex-col ${pageFonts}`}>
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
            Resources
          </h1>
        </header>
        <div className="mt-12 sm:mt-16">
          <ResourceList />
        </div>
      </div>
      <Footer />
    </main>
  );
}
