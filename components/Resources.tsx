import Link from "next/link";
import { careerGuide, otherResources } from "@/content";
import ResourceCard from "@/components/ResourceCard";

export function ResourceList({ compact = false }: { compact?: boolean }) {
  const Heading = compact ? "h3" : "h2";
  const { title, description, mapHref, videoId, videoTitle } = careerGuide;

  return (
    <>
      <figure
        id="career-guide"
        aria-labelledby="career-guide-title"
        className="grid scroll-mt-44 items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-8 lg:scroll-mt-28 lg:gap-10"
      >
        <iframe
          className="block aspect-video w-full border-0 bg-ink"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?start=1`}
          title={videoTitle}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <figcaption>
          <Heading id="career-guide-title" className="text-balance text-3xl leading-tight lg:text-4xl">
            {title}
          </Heading>
          <p className="mt-4 leading-relaxed text-muted">{description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-medium">
            <Link href={mapHref} className="bg-ink px-4 py-3 text-cream hover:opacity-90">
              Explore the Career Map
            </Link>
            <a
              href={`https://www.youtube.com/watch?v=${videoId}&t=1s`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:opacity-75"
            >
              Watch on YouTube
            </a>
          </div>
        </figcaption>
      </figure>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {otherResources.map((resource) => (
          <li key={resource.title}>
            <ResourceCard resource={resource} compact={compact} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Resources() {
  return (
    <section id="resources">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl font-medium tracking-[-0.01em] text-ink">
            Resources
          </h2>
          <Link
            href="/resources"
            className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-2 hover:underline"
          >
            All resources
          </Link>
        </div>
        <div className="mt-8">
          <ResourceList compact />
        </div>
      </div>
    </section>
  );
}
