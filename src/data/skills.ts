export type Skill = {
  name: string;
  icon: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    description: "Core programming and query languages used across backend services, web apps, and ML pipelines.",
    skills: [
      { name: "Java (21)", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "postgresql" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
    ],
  },
  {
    title: "Frameworks & Backend",
    description: "Full-stack architectures, RESTful APIs, and real-time WebSocket communication.",
    skills: [
      { name: "Spring Boot", icon: "springboot" },
      { name: "React", icon: "react" },
      { name: "Vite", icon: "vite" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "Flask", icon: "flask" },
      { name: "REST & STOMP WS", icon: "api" },
    ],
  },
  {
    title: "Databases & Security",
    description: "Relational persistence, schema migrations, resilience patterns, and auth.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL 8.0", icon: "database" },
      { name: "Flyway / H2", icon: "layers" },
      { name: "JWT & Bcrypt", icon: "jwt" },
      { name: "Resilience4j", icon: "shield" },
      { name: "Caffeine Cache", icon: "zap" },
    ],
  },
  {
    title: "AI, Data & Vision",
    description: "Applied computer vision, Python ML microservices, data analytics, and multi-LLM orchestration.",
    skills: [
      { name: "Gemini", icon: "gemini" },
      { name: "Claude", icon: "claude" },
      { name: "Prompt Engineering", icon: "sparkles" },
      { name: "face-api.js", icon: "eye" },
      { name: "Python ML Services", icon: "cpu" },
      { name: "Data Analytics", icon: "chart" },
    ],
  },
  {
    title: "Cloud, DevOps & Tools",
    description: "Cloud platforms, containerization, automated testing, and deployment workflows.",
    skills: [
      { name: "Microsoft Azure", icon: "cloud" },
      { name: "AWS Foundations", icon: "aws" },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Maven & Gunicorn", icon: "package" },
      { name: "JUnit", icon: "test" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
];
