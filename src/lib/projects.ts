import { github } from "./profile";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  details: string;
  tags: string[];
  live: string;
  source?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "cloudone",
    title: "CloudOne",
    category: "Cloud IDE",
    description: "A browser IDE for editing code with AI, running a terminal, and deploying to your own server.",
    details: "Import a GitHub repository and edit it in Monaco. A WebSocket connection streams terminal output, and live build logs help you trace a failed Docker deployment back to the exact step.",
    tags: ["React", "TypeScript", "Node.js", "WebSockets", "Docker"],
    live: "https://cloudone.live/",
    source: `${github}/cloudforgeai`,
  },
  {
    slug: "farmagrid",
    title: "Farmagrid",
    category: "Agriculture management system",
    description: "An agriculture management system for tracking crops, land records, inventory, and daily farm work.",
    details: "Farmers can record planting and harvest dates, check supplies, and organize land parcels from one dashboard. An AI agent delivers scheduled weather updates to help plan the day’s work.",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://www.farmagrid.in/",
    source: `${github}/Agritech-manage-`,
  },
  {
    slug: "rescue-routes",
    title: "Rescue Routes",
    category: "Animal welfare",
    description: "A home for animal rescue stories, volunteer sign-ups, and donations for treatment and shelter.",
    details: "The site brings the rescue team’s work in Bhopal together in one place. Visitors can follow a dog’s recovery, explore adoption campaigns, and find a way to volunteer or donate.",
    tags: ["Next.js", "React", "Node.js"],
    live: "https://www.rescueroutes.org/",
  },
];

export const otherProjects = [
  {
    title: "VolConnect",
    description: "Coordinates volunteers and NGOs through sign-ups and live updates.",
    stack: "Next.js, Supabase, WebSockets",
  },
  {
    title: "Support AI",
    description: "Routes support tickets and suggests replies for customer service agents.",
    stack: "React, Node.js, OpenAI API, MongoDB",
  },
  {
    title: "TrustChain",
    description: "Verifies documents and records an audit trail on the blockchain.",
    stack: "React, Solidity, Web3.js, Node.js",
  },
  {
    title: "WesFoundation",
    description: "A school management system for enrollment, attendance, grades, and parent communication.",
    stack: "React, Node.js, Express, MySQL",
  },
];
