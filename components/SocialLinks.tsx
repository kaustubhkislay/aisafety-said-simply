const socialChannels = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@AI.Said.Simply",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z",
  },
  {
    name: "Substack",
    href: "https://aisaidsimply.substack.com",
    path: "M3 0h18v2H3zm0 5h18v2H3zm0 5h18v14l-9-5-9 5Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/ai-said-simply/",
    path: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z",
  },
  {
    name: "X / Twitter",
    href: "https://x.com/AISaidSimply",
    path: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L.8 2h6.5l4.5 6.8L18.9 2ZM17.9 20h1.7L6.3 4H4.5L17.9 20Z",
  },
];

export default function SocialLinks() {
  return (
    <ul aria-label="Social media" className="mt-4 -ml-2.5 flex flex-wrap gap-2 [--color-focus:currentColor]">
      {socialChannels.map(({ name, href, path }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            title={name}
            className="flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" fillRule="evenodd" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
