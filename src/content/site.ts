// All of the site's personal content lives here. Edit this file to update the
// site; the components read from it and need no changes for content updates.

export const profile = {
  name: "Dilen Govin",
  role: "Software Engineer",
  focus: "Angular & Full Stack · AI Automation",
  location: "Phoenix, AZ",
  availability: "Open to opportunities",
  url: "https://dilengovin.com",
  email: "dilengovin@gmail.com",
  photo: "/profile.jpg",
  resume: "/resume.pdf",
  summary:
    "Software engineer specializing in Angular and full-stack web apps, with a growing focus on AI automation using the Claude API, n8n, and MCP.",
  // Hero line. Words wrapped in *asterisks* render in the accent color.
  pitch:
    "I build *Angular* and full-stack web apps, with a growing focus on *AI automation* using the Claude API, n8n, and MCP.",
  bio: [
    "I'm a software engineer at AVANA Companies in the Phoenix area. I've been migrating a legacy Angular 8 application to a standalone Angular 21, PrimeNG, and Tailwind rewrite while the production system stays live. I also built the shared HTTP and authentication layer used across four applications.",
    "I build AI automation pipelines with n8n, the Claude API, and MCP servers, from enriching legacy blog content to triaging bugs from Slack into Notion.",
  ],
};

export const links = [
  { label: "GitHub", href: "https://github.com/dilengovin" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dilen-govin/" },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;

export type Job = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  tech: string[];
  /**
   * Show this job as a single line (`summary`) instead of highlights and
   * tech tags. Used for roles kept for work-history continuity.
   */
  compact?: { summary: string };
};

export const experience: Job[] = [
  {
    company: "AVANA Companies",
    title: "Software Engineer",
    location: "Peoria, AZ",
    start: "Apr 2024",
    end: "Present",
    highlights: [
      "Migrated five feature modules from a legacy Angular 8 app into a standalone Angular 21, PrimeNG, and Tailwind rewrite spanning thirteen major versions, keeping production live throughout.",
      "Led the Angular 17 and 18 upgrades and wrote the Angular 21 modernization audit that re-scoped the work to standalone and zoneless migration.",
      "Built AI automation pipelines with n8n, the Claude API, and MCP servers, including a Webflow content workflow with Notion-based human review for 90 legacy blog posts and a Slack-to-Notion bug triage system.",
      "Engineered the shared HTTP layer used across four applications: interceptors, Keycloak/OAuth with route guards, and global error handling.",
      "Work across the stack: define API contracts, generate typed OpenAPI clients, and build the consuming UI and NgRx state.",
    ],
    tech: ["Angular", "TypeScript", "RxJS", "NgRx", "PrimeNG", "Tailwind CSS", "n8n", "Claude API", "MCP"],
  },
  {
    company: "Honeywell International",
    title: "ServiceNow Engineer (Systems Analyst)",
    location: "Phoenix, AZ",
    start: "Jun 2020",
    end: "Dec 2022",
    highlights: [
      "Automated scheduled maintenance across 5,000+ servers, improving reliability at business-critical US sites.",
      "Designed remediation workflows that resolved 100,000+ infrastructure vulnerabilities.",
      "Redesigned the Building Technology Systems order fulfillment workflow, cutting completion time by 35%.",
      "Built an Agent Intelligence model that classifies IT incidents with 96% accuracy.",
    ],
    tech: ["ServiceNow", "JavaScript", "Python"],
    compact: {
      summary:
        "Built workflow automation and an incident classification model on the ServiceNow platform.",
    },
  },
  {
    company: "University of Arizona, Eller College of Management",
    title: "Software Engineer",
    location: "Tucson, AZ",
    start: "Aug 2018",
    end: "May 2020",
    highlights: [
      "Developed full-stack features for a university advisor management platform.",
      "Built RESTful endpoints and server-rendered views consumed by web and Xamarin mobile clients.",
      "Wrote xUnit tests and resolved production issues across application and database layers.",
    ],
    tech: ["ASP.NET MVC", "C#", "SQL", "xUnit"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "C#", "Python", "SQL"],
  },
  {
    group: "Frontend",
    items: ["Angular", "RxJS", "NgRx", "Signals", "PrimeNG", "Tailwind CSS", "Bootstrap", "SCSS"],
  },
  {
    group: "Backend & data",
    items: ["ASP.NET MVC", "REST API design", "OpenAPI codegen", "OAuth / Keycloak", "Azure SQL"],
  },
  {
    group: "AI & automation",
    items: ["Claude API", "n8n", "Model Context Protocol", "Webflow Data API"],
  },
  {
    group: "Tools & testing",
    items: ["Git", "Docker", "ServiceNow", "Jira", "Jasmine / Karma", "xUnit"],
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  href?: string;
  repo?: string;
  period: string;
};

export const projects: Project[] = [
  {
    name: "DnD Campaign Manager",
    description:
      "Campaign manager built with Angular 21 standalone components, Signals, and zoneless change detection. Accounts track campaigns, characters, inventory, and quests, stored in PostgreSQL.",
    tech: ["Angular 21", "TypeScript", "Signals", "PostgreSQL", "Vitest"],
    repo: "https://github.com/dilengovin/dnd-campaign-manager",
    period: "Apr 2026 – present",
  },
  {
    name: "dilengovin.com",
    description:
      "This site. Rebuilt from a Flask app on Heroku into a statically rendered Next.js site on Vercel, with an MDX blog.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    repo: "https://github.com/dilengovin/dilengovin.com",
    period: "2020 – present",
  },
  {
    name: "Clocked Digital Logic Simulator (HWC)",
    description:
      "Honors thesis: a Python simulator and visualizer for clocked digital logic written in Hardware C, built to help professors teach assembly and digital logic.",
    tech: ["Python", "C", "Bison", "Tkinter"],
    repo: "https://github.com/dilengovin/HWC",
    period: "Aug 2019 – May 2020",
  },
];

export const education = {
  school: "University of Arizona",
  degree: "B.S. Computer Science",
  minors: ["Business Administration", "History"],
  honors: ["Honors College", "Magna Cum Laude"],
  graduated: "May 2020",
};
