export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  accent: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Data Analytics",
    description: "Transforming raw data into actionable insights.",
    icon: "chart",
    accent: "#22D3EE",
    skills: [
      "SQL",
      "Python",
      "R",
      "Microsoft Excel",
      "Google Sheets",
      "Data Cleaning",
    ],
  },
  {
    title: "Data Visualization",
    description: "Communicating complex information through meaningful visuals.",
    icon: "visualization",
    accent: "#8B3DFF",
    skills: [
      "Tableau",
      "Matplotlib",
      "Dashboard Design",
      "Data Storytelling",
    ],
  },
  {
    title: "Web Development",
    description: "Building responsive and accessible digital experiences.",
    icon: "code",
    accent: "#2563EB",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Astro",
      "Tailwind CSS",
    ],
  },
  {
    title: "Development Tools",
    description: "Managing modern development workflows and deployments.",
    icon: "terminal",
    accent: "#F97316",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Cloudflare",
      "GitHub Codespaces",
    ],
  },
];