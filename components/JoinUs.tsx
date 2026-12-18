import Link from "next/link";
import { roles } from "@/content";

/** Orange call-out pointing to /careers. Lists the open roles by name. */
export default function JoinUs() {
  return (
    <section id="get-involved" className="bg-library-live">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 py-12 sm:py-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium tracking-[-0.01em] text-ink">Get involved</h2>
          <p className="mt-3 leading-relaxed text-ink">
            Help people understand AI safety. We pay $250 per completed explainer or short video.
          </p>
          <p className="mt-2 leading-relaxed text-ink">
            Open roles: <span className="font-semibold">{roles.map((r) => r.title).join(", ")}</span>
          </p>
        </div>
        <Link
          href="/careers"
          className="rounded-card bg-ink px-5 py-3 text-sm font-semibold whitespace-nowrap text-cream transition-opacity duration-150 ease-out hover:opacity-90"
        >
          See open roles
        </Link>
      </div>
    </section>
  );
}
