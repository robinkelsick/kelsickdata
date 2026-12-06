export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string | null;
  accent: string;
  status: "planned" | "in-progress" | "completed";
  featured: boolean;
  href: string | null;
  overview?: string;
  objectives?: string[];
  methodology?: string;
  results?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "vesselworks",
    title: "VesselWorks",
    category: "Web Development",
    description:
      "A manufacturing and shipping management platform designed to streamline order fulfillment.",
    technologies: ["Astro", "Tailwind CSS", "SQL"],
    image: null,
    accent: "#22D3EE",
    status: "planned",
    featured: true,
    href: null,
    overview:
      "VesselWorks is a fictional water bottle manufacturing company used to simulate real-world manufacturing, order management, and shipping workflows.",

    objectives: [
      "Centralize order and package information.",
      "Track manufacturing and shipping progress.",
      "Improve multi-order consolidation.",
      "Identify operational bottlenecks.",
    ],
  },
  {
    id: "retail-intelligence",
    title: "Retail Intelligence",
    category: "Data Analytics",
    description:
      "An exploratory analysis of retail sales, customer behavior, and business performance.",
    technologies: ["Python", "SQL", "Tableau"],
    image: null,
    accent: "#8B3DFF",
    status: "planned",
    featured: true,
    href: null,
  },
  {
    id: "hoopmetrics",
    title: "HoopMetrics",
    category: "Sports Analytics",
    description:
      "A data-driven exploration of basketball player performance and statistical trends.",
    technologies: ["Python", "SQL", "Pandas"],
    image: null,
    accent: "#F97316",
    status: "planned",
    featured: true,
    href: null,
  },
];
