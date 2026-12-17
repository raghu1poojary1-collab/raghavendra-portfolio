export type JourneyEntry = {
  year: string;
  title: string;
  detail: string;
  status?: "current" | "future";
};

export const journey: JourneyEntry[] = [
  { year: "2024", title: "Foundations in IT & CSE", detail: "Completed NIIT Foundation Active Basic IT certification and core computer engineering coursework at VTU." },
  { year: "H1 2026", title: "Applied AI, Cloud & Security", detail: "Built SleepSense and DeepScan; earned IIT Bombay Java (95%), IBM Data Science, AWS AI/ML, and Forage job simulations." },
  { year: "H2 2026", title: "MediPulse, SkillBridge & Multi-LLM Tooling", detail: "Engineered Spring Boot + React full-stack systems with WebSockets, Resilience4j, AST code review, and live deployments.", status: "current" },
  { year: "Next", title: "What’s next?", detail: "Open to software engineering internships, full-stack & AI roles, and high-ownership product teams.", status: "future" },
];
