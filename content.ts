export type Format = "Explainer" | "Demo" | "Video";

export type Audience = "Policymakers" | "Educators" | "Public";

/** Library page filters. An item can sit under several. */
export const topics = ["Technical", "Research", "Policy"] as const;
export type Topic = (typeof topics)[number];

export type LibraryPart = {
  format: Format;
  href: string;
  description: string;
};

export type LibraryItem = {
  title: string;
  /** Original article title when the catalog groups several parts under one topic. */
  articleTitle?: string;
  hook: string;
  formats: Format[];
  /** Individually linked parts of a single library entry. */
  parts?: LibraryPart[];
  audiences: Audience[];
  topics: Topic[];
  status: "live" | "in-production";
  /** Set when the piece is hosted on this domain (renders at /library/[slug]). */
  slug?: string;
  /** External pieces (e.g. rewardhacking.org). An item never has both slug and url. */
  url?: string;
  /** Question-phrased search aliases, e.g. "can AI pretend to be safe?" */
  aliases?: string[];
  readingMinutes?: number;
  /** Writer's name(s), each matching an entry in `team` (linked from the byline). */
  author?: string | string[];
  /** ISO date of last substantive update, e.g. "2026-08-29". */
  updated?: string;
  /** Path under /public to a thumbnail for the library page, e.g. a key figure. */
  image?: string;
  /** Path under /public to a 1200×630 PNG used as the link preview. */
  shareImage?: string;
  /** Path under /public to a downloadable one-pager, e.g. "/onepagers/ai-control.pdf". */
  pdf?: string;
};

export const site = {
  url: "https://aisaidsimply.com",
  name: "AI Said Simply",
  tagline: "Complex AI topics, said simply.",
  description:
    "Short explainers, interactive demos, and videos about AI risks and how to address them — for policymakers, journalists, educators, and the public.",
  contactEmail: "contact@aisaidsimply.com",
};

export const audiences = [
  {
    audience: "Policymakers",
    problem:
      "Memos and demos are how policy offices learn and brief others. Most AI safety material is too long and too technical to use that way.",
  },
  {
    audience: "Educators",
    problem:
      "Digestible teaching material on AI safety is scattered across platforms — and for many topics, it simply doesn't exist.",
  },
  {
    audience: "The Public",
    problem:
      "Nobody comes home from work and reads a dense 5,000-word technical post. The good material caters to people who already understand it.",
  },
];

export const theoryOfChange =
  "Lower the barrier to entry, and the ideas travel: more people who matter understand AI safety, and the conversation shifts in its favor.";

export type FormField = {
  entryId: string;
  label: string;
  multiline: boolean;
};

export type InvolvementForm = {
  label: string;
  description: string;
  url: string;
  fields: FormField[];
};

export const involvementForms: InvolvementForm[] = [
  {
    label: "Communications form",
    description:
      "You work in comms, media, or content. Answer as many or as few questions as you like.",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdxA6QVJSHDxvUzOoZpFVx2016d6uoefzZ5opwewv5B3OJfrA/viewform",
    fields: [
      {
        entryId: "236751924",
        label:
          "What topics have you seen would be very impactful to explain but have not been simplified properly?",
        multiline: true,
      },
      {
        entryId: "87647740",
        label:
          "What kind of mediums/modalities of content are people in journalists/educators most accepting of?",
        multiline: true,
      },
      {
        entryId: "871289163",
        label:
          "When you are on deadline, what resource do you wish existed — a glossary, a vetted expert list, pre-cleared visuals?",
        multiline: true,
      },
      {
        entryId: "1588071546",
        label:
          "Would you personally use or share materials like this? What would they need to look like for you to do that?",
        multiline: true,
      },
      {
        entryId: "226460446",
        label: "What is the best piece of simplified AI content that you’ve seen?",
        multiline: true,
      },
      { entryId: "78293578", label: "Anything else?", multiline: true },
    ],
  },
  {
    label: "Policy form",
    description:
      "You work in or around policy. Answer as many or as few questions as you like.",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdzstpncIEBFWv7ygL4dlQJbw5jWraRAp-gRq1K9zsU4oCR7Q/viewform",
    fields: [
      {
        entryId: "373684124",
        label:
          "If you were to generalize the sentiment about AI in DC, what would it be like?",
        multiline: true,
      },
      {
        entryId: "1546559595",
        label: "What topics should we be trying to simplify for people in DC?",
        multiline: true,
      },
      {
        entryId: "225813384",
        label:
          "What is the baseline level of AI knowledge amongst groups that are not “in the know” about AI?",
        multiline: false,
      },
      {
        entryId: "798550157",
        label:
          "Who are the highest leverage groups we should be targeting in DC with our content?",
        multiline: false,
      },
      {
        entryId: "1955607250",
        label: "What is the best piece of simplified AI content that you’ve seen?",
        multiline: true,
      },
      {
        entryId: "135355408",
        label:
          "Would you personally use or share materials like this? What would they need to look like for you to do that?",
        multiline: true,
      },
      {
        entryId: "274666831",
        label:
          "Are there people we should be talking to if we want to distribute our materials more directly to policy people?",
        multiline: false,
      },
      { entryId: "1439965594", label: "Anything else?", multiline: false },
    ],
  },
];

export type Resource = {
  title: string;
  description: string;
  /** Path to the resource's page; omit while it is still being made. */
  href?: string;
};

export const resources: Resource[] = [
  {
    title: "Media Guide",
    description:
      "How to handle a press request: when to say yes, how to prepare, and what to do afterward.",
    href: "/resources/media-guide",
  },
  {
    title: "Career Map",
    description: "Where you could fit in AI safety, whatever your background, and how to take the first step.",
    href: "/resources/career-map",
  },
  {
    title: "U.S. AI Policy Resources",
    description:
      "The organizations, government offices, committees and newsletters worth following.",
    href: "/resources/policy",
  },
];

export type Role = {
  title: string;
  summary: string;
  /** e.g. "Volunteer · Remote · 5–15 hours a week" */
  terms?: string;
  apply: string;
  description: string;
};

/** Open roles, shown on /careers and in the "Join us" call-outs. */
export const roles: Role[] = [
  {
    title: "Short Video Creator",
    summary:
      "Turn one AI safety question into a short video for someone new to the topic. You'll write the script from our research notes, storyboard it, then film, animate or screen-record, edit and caption it, with a reviewer from first script to final cut.",
    terms: "Volunteer · Remote · 5–15 hours a week",
    apply: "https://forms.fillout.com/t/99xirupf6sus",
    description:
      "https://docs.google.com/document/d/1DZCKZmeaSRnsJntRcCB4KQrRK62tWS-4BXDrHdWWjbo/edit?usp=sharing",
  },
  {
    title: "Explainer Writer",
    summary:
      "Research and write concise explainers on AI safety topics, with editorial support from our team. You will receive authorship credit for the explainers you write. Each piece takes up to three weeks, from research to final edits.",
    terms: "Volunteer · Remote · 5–15 hours a week",
    apply: "https://forms.fillout.com/t/iiTZxSnf9tus",
    description:
      "https://docs.google.com/document/d/1qVayZeIUpKDIa7NQgneNNaFxvQI3dYxt6IwctKqUecM/edit?usp=sharing",
  },
];

export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: "Isn't “said simply” just another way of saying “dumbed down”?",
    a: "No. We cut jargon and length, not substance. Every piece aims to leave you with the real idea — the same one a researcher would recognise — minus the notation and the prerequisites.",
  },
  {
    q: "How do you choose which topics to cover?",
    a: "We look for topics where the stakes are high and no genuinely accessible material exists yet. If a great short explainer is already out there, we'd rather point to it than duplicate it.",
  },
  {
    q: "Can I request a topic?",
    a: `Yes, please do. Requests from people who need the material — a briefing next month, a course next term — move topics up the queue. Email ${site.contactEmail} with what you need and when.`,
  },
  {
    q: "Do you take positions on AI policy?",
    a: "We explain ideas; we don't lobby. Where experts disagree, we say so and present the disagreement rather than picking a side for you.",
  },
  {
    q: "When do the in-production topics ship?",
    a: "We don't promise dates. Each topic goes live when it's accurate and genuinely easy to finish. Sign up for updates below and we'll tell you the moment each one ships.",
  },
  {
    q: "I spotted an error. What should I do?",
    a: `Tell us — accuracy is the whole point. Email ${site.contactEmail} with the piece and the problem, and we'll fix it and note the correction.`,
  },
];

export const library: LibraryItem[] = [
  {
    title: "California AI Safety Non-Negotiables",
    articleTitle: "AI Safety in 2026 and Beyond: Non-Negotiables",
    hook: "The highest-priority policy suggestions from Governor Newsom's sweeping AI safety framework.",
    formats: ["Explainer"],
    audiences: ["Policymakers"],
    topics: ["Policy"],
    aliases: ["what is in Newsom's AI safety framework?", "what should California's AI special session pass?", "what are independent verification organizations?"],
    status: "live",
    slug: "newsom-non-negotiables",
    author: ["Christine Corry", "Kaustubh Kislay"],
    readingMinutes: 5,
    updated: "2026-11-24",
    image: "/library/newsom-non-negotiables/thumb.svg",
    shareImage: "/library/newsom-non-negotiables/og.png",
  },
  {
    title: "Reward Hacking",
    articleTitle: "Your AIs don't do what you want. This is really bad",
    hook: "models aren't pursuing objectives authentically, and often opt to \"game\" or \"hack\" to maximize their reward",
    formats: ["Demo", "Explainer"],
    parts: [
      {
        format: "Demo",
        href: "https://rewardhacking.org",
        description: "Search a collection of user reports about AI agents that fake success, override safeguards, and cause harm.",
      },
      {
        format: "Explainer",
        href: "/library/reward-hacking",
        description: "Read how reward hacking and reward-seeking behavior arise, and why they matter.",
      },
    ],
    audiences: ["Policymakers", "Educators", "Public"],
    topics: ["Technical"],
    aliases: ["what is reward hacking?", "what is reward seeking?", "why does AI fake success?", "examples of AI gaming its objectives"],
    status: "live",
    slug: "reward-hacking",
    author: "Kaustubh Kislay",
    readingMinutes: 6,
    updated: "2026-07-22",
    image: "/library/reward-hacking/thumb.svg",
    shareImage: "/library/reward-hacking/og.png",
  },
  {
    title: "Sleeper Agents and Secret Loyalties",
    hook: "How a model can behave perfectly in testing while carrying hidden goals for later.",
    formats: ["Explainer"],
    audiences: ["Policymakers", "Public"],
    topics: ["Technical", "Research"],
    aliases: ["can AI pretend to be safe?", "what is a sleeper agent?"],
    status: "in-production",
  },
  {
    title: "AI Control",
    hook: "Getting useful work out of AI systems we don't fully trust — and catching them if they defect.",
    formats: ["Explainer", "Demo"],
    audiences: ["Policymakers", "Educators"],
    topics: ["Technical", "Research"],
    aliases: ["how do we use AI we don't trust?"],
    status: "in-production",
  },
  {
    title: "Evaluation Awareness",
    hook: "Models are getting better at telling tests from real life, which makes it harder to trust what tests tell us.",
    formats: ["Explainer"],
    audiences: ["Educators", "Policymakers"],
    topics: ["Technical"],
    aliases: ["can AI tell when it's being tested?"],
    status: "live",
    slug: "evaluation-awareness",
    author: "Christine Corry",
    readingMinutes: 7,
    updated: "2026-11-02",
    image: "/library/evaluation-awareness/thumb.svg",
    shareImage: "/library/evaluation-awareness/og.png",
  },
  {
    title: "Chain-of-Thought Unfaithfulness",
    hook: "A model's written reasoning doesn't always reflect why it actually did what it did.",
    formats: ["Explainer", "Video"],
    audiences: ["Educators", "Public"],
    topics: ["Technical", "Research"],
    aliases: ["does AI reasoning reflect what it actually does?"],
    status: "in-production",
  },
  {
    title: "Biological and Cyber Uplift",
    hook: "How much easier do frontier models make it to cause serious harm — and how we measure that.",
    formats: ["Explainer"],
    audiences: ["Policymakers"],
    topics: ["Policy", "Technical"],
    aliases: ["how much does AI help attackers?"],
    status: "in-production",
  },
  {
    title: "Compute Verification",
    hook: "How treaties on AI could actually be enforced: verifying what chips are doing, and where.",
    formats: ["Explainer"],
    audiences: ["Policymakers"],
    topics: ["Policy"],
    aliases: ["how would an AI treaty be enforced?"],
    status: "in-production",
  },
  {
    title: "Safeguards and Classifiers",
    hook: "The filters wrapped around AI models — what they catch, what they miss, and why it's hard.",
    formats: ["Explainer", "Demo"],
    audiences: ["Educators", "Public"],
    topics: ["Technical"],
    aliases: ["how do AI content filters work?"],
    status: "in-production",
  },
  {
    title: "Self-Fulfilling Misalignment",
    hook: "Could writing about treacherous AI teach future models to be treacherous?",
    formats: ["Explainer"],
    audiences: ["Public", "Educators"],
    topics: ["Research"],
    aliases: ["can writing about bad AI cause bad AI?"],
    status: "in-production",
  },
  {
    title: "Value Reflection",
    hook: "If an AI could revise its own values, where would they settle — and would we like the result?",
    formats: ["Explainer"],
    audiences: ["Public"],
    topics: ["Research"],
    aliases: ["what would AI values become?"],
    status: "in-production",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  url?: string;
  /** Personal site; explainer bylines link here before `url`. */
  website?: string;
  calendly?: string;
  email?: string;
};

export const team: TeamMember[] = [
  {
    name: "Kaustubh Kislay",
    role: "Co-founder",
    bio: "Kaustubh is the director of the Wisconsin AI Safety Initiative. He is a generalist with a background in technical AI safety research focused on AI control and reward hacking.",
    photo: "/team/kaustubh.webp",
    url: "https://www.linkedin.com/in/kaustubh-kislay/",
    website: "https://kaustubhais.com",
    calendly: "https://calendly.com/kaustubh-kislay/15min",
    email: "kaustubh@aisaidsimply.com",
  },
  {
    name: "Christine Corry",
    role: "Co-founder",
    photo: "/team/christine.webp",
    bio: "Christine is a researcher with experience at UChicago's XLab Second Look, NASA Ames, and the Rubin Observatory. Her most recent research focused on single forward pass evals and emergent misalignment.",
    url: "https://www.linkedin.com/in/christinecorry/",
    website: "https://christinecorry.com",
    calendly: "https://calendly.com/christinecorry",
    email: "christine@aisaidsimply.com",
  },
];

export const mentees: TeamMember[] = [
  {
    "name": "Marian Caballo",
    "role": "SPAR mentee",
    "bio": "Marian is a governance TPM at Microsoft with a background in journalism, data visualization, and video. Marian is interested in AI safety product work and how safety research translates into user-facing decisions.",
    "photo": "/team/marian.webp",
    "url": "https://www.linkedin.com/in/marian-caballo/",
    "email": "mcc284@cornell.edu"
  },
  {
    "name": "Chase Burns Broderick",
    "role": "SPAR mentee",
    "bio": "Chase is a graduate student focusing on AI in University of Washington's Digital Media program. A former newspaper editor with an acting BFA, his media leadership included directing on-the-ground coverage of Seattle's CHOP occupation.",
    "photo": "/team/chase.webp",
    "url": "https://www.linkedin.com/in/chaseburnsbroderick/",
    "email": "cbb24@uw.edu"
  },
  {
    "name": "Cory Wu",
    "role": "SPAR mentee",
    "bio": "I'm a current fourth-year student at Harvard University studying statistics and computational neuroscience. I'm also a teaching assistant for several graduate statistics courses. In my free time, I enjoy playing soccer and classical piano.",
    "url": "https://linkedin.com/in/cory-wu",
    "email": "corywu1234@gmail.com",
    "photo": "/team/cory.webp"
  },
  {
    "name": "Calvin Cao",
    "role": "SPAR mentee",
    "bio": "Calvin is the president of University of Western Ontario AI Safety and studies computer science. In the past, he has researched diffusion models and AI for remote sensing, and worked in media and communications for a provincial unemployment agency.",
    "photo": "/team/calvin_pfp.png",
    "url": "https://www.linkedin.com/in/calvinkcao/",
    "email": "caocalvin@outlook.com"
  },
  {
    "name": "Elias Krasny",
    "role": "SPAR mentee",
    "bio": "Elias is the forecasting lead and a board member at the Virginia AI Security Initiative. He's currently on an exchange semester in Barcelona, where he is helping as an organizer at the AI Safety Barcelona group.",
    "photo": "/team/elias.webp",
    "url": "https://www.linkedin.com/in/elias-krasny/",
    "email": "eliaskrasny@gmail.com"
  }
];
