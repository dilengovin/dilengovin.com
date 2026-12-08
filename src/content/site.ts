// All of the site's personal content lives here. Edit this file to update the
// site; the components read from it and need no changes for content updates.

export const profile = {
  name: "Dilen Govin",
  role: "Software Engineer",
  location: "Phoenix, AZ",
  url: "https://dilengovin.com",
  email: "dilengovin@gmail.com",
  photo: "/profile.jpg",
  resume: "/resume.pdf",
  summary:
    "Software engineer with 5+ years of experience building reliable, well-tested software for real business needs: internal platforms, automation, and full-stack web apps.",
  bio: [
    "I'm a software engineer based in Phoenix. I spent several years at Honeywell shipping features for a company-wide IT cloud platform: automating workflows, cutting runtime, and building tools that removed more than 100,000 security vulnerabilities from the fleet.",
    "Lately I've been going deep on modern web development, building full-stack apps with Angular, NestJS, PostgreSQL, React, and Next.js. I like clean architecture, good tests, and software that quietly does its job.",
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
};

export const experience: Job[] = [
  {
    company: "Honeywell International",
    title: "Software Engineer",
    location: "Phoenix, AZ",
    start: "Jun 2020",
    end: "Dec 2022",
    highlights: [
      "Designed and shipped 50+ user-requested features for the corporate IT cloud computing web platform.",
      "Built a Flask app to schedule monthly patching, removing over 100,000 vulnerabilities and raising platform security by 25%.",
      "Redesigned the team's transition coordination app, cutting time to completion by 35%.",
      "Refactored shared JavaScript libraries for a 5% runtime improvement and added new API integrations.",
    ],
    tech: ["Python", "JavaScript", "Flask", "ServiceNow"],
  },
  {
    company: "University of Arizona, Eller College",
    title: "Software Engineer",
    location: "Tucson, AZ",
    start: "Aug 2018",
    end: "May 2020",
    highlights: [
      "Implemented faculty-requested features for the Eller Student Management System (eSMS).",
      "Maintained an xUnit test suite covering 75% of the codebase.",
    ],
    tech: [".NET", "C#", "Bootstrap", "Azure"],
  },
  {
    company: "Honeywell International",
    title: "Software Engineer Intern",
    location: "Tempe, AZ",
    start: "May 2019",
    end: "Aug 2019",
    highlights: [
      "Built machine learning models to classify IT help desk tickets.",
    ],
    tech: ["Python", "ServiceNow"],
  },
  {
    company: "State Farm Insurance",
    title: "Software Engineer Intern",
    location: "Bloomington, IL",
    start: "May 2018",
    end: "Aug 2018",
    highlights: [
      "Created an internal tool for secure FTP between mainframes and application servers.",
    ],
    tech: ["REXX", "Assembly"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C#", "Java", "SQL"],
  },
  {
    group: "Frameworks",
    items: ["Angular", "React", "Next.js", "NestJS", "Node.js", ".NET", "Flask"],
  },
  {
    group: "Tools & platforms",
    items: ["Git", "Docker", "PostgreSQL", "Prisma", "Azure", "Vercel", "ServiceNow", "Jira"],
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
      "Full-stack app for running Dungeons & Dragons campaigns: campaigns, characters, quests, and inventory, with session auth and a tested API.",
    tech: ["Angular", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    repo: "https://github.com/dilengovin/dnd-campaign-manager",
    period: "2026",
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
    name: "HardwareC (HWC)",
    description:
      "Honors thesis with graduate students and faculty: a C-like specification language and simulator for teaching clocked digital logic. I built the Python GUI simulator and fleshed out the compiler.",
    tech: ["Python", "C", "Bison", "Tkinter"],
    repo: "https://github.com/dilengovin/HWC",
    period: "2019 – 2020",
  },
];

export const education = {
  school: "University of Arizona",
  degree: "B.S. Computer Science",
  minors: ["Business Administration", "History"],
  graduated: "May 2020",
};
