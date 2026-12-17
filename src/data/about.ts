export type AboutCard = {
  label: string;
  title: string;
  detail: string;
  depth: 1 | 2 | 3;
  className: string;
};

export const aboutCards: AboutCard[] = [
  { label: "Identity", title: "RAGHAVENDRA", detail: "BE CSE · Full-stack, Cloud & AI developer", depth: 3, className: "about-card-identity" },
  { label: "Education", title: "BE CSE", detail: "Visvesvaraya Technological University", depth: 2, className: "about-card-education" },
  { label: "Development", title: "FULL-STACK", detail: "React, TypeScript, Spring Boot & Node.js", depth: 2, className: "about-card-development" },
  { label: "Cloud & DevOps", title: "CLOUD", detail: "Azure, AWS, Docker & resilient architectures", depth: 2, className: "about-card-mobile" },
  { label: "AI & Vision", title: "APPLIED AI", detail: "Multi-LLM workflows, Python ML & computer vision", depth: 3, className: "about-card-ai" },
  { label: "Location", title: "BENGALURU", detail: "Karnataka, India", depth: 1, className: "about-card-location" },
  { label: "Philosophy", title: "BUILD. BREAK.", detail: "Learn. Ship. Repeat.", depth: 2, className: "about-card-philosophy" },
];
