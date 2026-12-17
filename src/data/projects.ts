import type { ProjectVisualId } from "@/components/project-visuals";

export type ProjectLink = {
  label: "Live demo" | "Download for Windows" | "GitHub" | "View source" | "Private repository" | "Case study";
  href: string;
};

export type ProjectCaseSection = {
  label: string;
  title: string;
  paragraphs: string[];
  items?: string[];
};

export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  secondaryDescription: string;
  technologies: string[];
  caseTechnologies?: string[];
  github: string;
  githubLabel?: "GitHub" | "View source" | "Private repository";
  liveDemo?: string;
  download?: string;
  caseStudy: string;
  visual: ProjectVisualId;
  engineering: string[];
  media: { label: string; src: string | null; alt: string; caption?: string }[];
  mediaHeading?: string;
  mediaDescription?: string;
  galleryType?: "desktop" | "mobile";
  caseSections?: ProjectCaseSection[];
  tone: "paper" | "charcoal";
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "medipulse",
    title: "MediPulse",
    category: "Full-Stack / Real-Time Healthcare",
    description:
      "A real-time healthcare availability platform connecting patients and hospital admins.",
    secondaryDescription:
      "Supports 10 South Asian languages (including Urdu RTL), Web Speech API voice search, Leaflet.js map routing, prescription OCR, QR hub, and Emergency SOS.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Spring Boot 3.3.4", "Java 21", "WebSocket / STOMP"],
    caseTechnologies: [
      "React & TypeScript",
      "Vite & Tailwind CSS",
      "Spring Boot 3.3.4 (Java 21)",
      "Flyway Migrations",
      "Resilience4j & Caffeine",
      "WebSocket / STOMP",
      "JWT Authentication",
      "Leaflet.js & Web Speech API",
    ],
    github: "https://github.com/raghu1poojary1-collab/Meddiplus",
    liveDemo: "https://medipulse-live.embarko.app",
    caseStudy: "/projects/medipulse",
    visual: "medipulse",
    engineering: [
      "Real-time WebSocket/STOMP live bed, doctor, and medicine availability updates",
      "10 South Asian languages with full Urdu Right-to-Left layout mirroring",
      "Optimistic locking (@Version) and transactional outbox notifications",
      "Resilience4j circuit breakers and Caffeine caching for fault tolerance",
      "Flyway database migrations and JWT-secured hospital admin endpoints",
      "Voice search, Leaflet.js routing, prescription OCR, QR hub, and SOS dialer",
    ],
    media: [
      {
        label: "Live Hospital Dashboard",
        src: "/projects/MediPulse/dashboard.jpg",
        alt: "MediPulse dashboard displaying real-time doctor, medicine, and facility availability",
        caption:
          "Patients verify doctor duty status, medicine stock, and facility updates before traveling.",
      },
      {
        label: "Regional Map Routing",
        src: "/projects/MediPulse/regional-map.jpg",
        alt: "MediPulse interactive Leaflet.js regional facility map",
        caption:
          "Leaflet.js map routing surfaces nearby clinics and health centers across semi-urban and rural regions.",
      },
      {
        label: "Predictive Analytics",
        src: "/projects/MediPulse/predictive-analytics.jpg",
        alt: "MediPulse hospital analytics and availability forecasting view",
        caption:
          "Hospital admins monitor availability demand, stock trends, and outbox notifications in real time.",
      },
    ],
    galleryType: "desktop",
    caseSections: [
      {
        label: "Overview",
        title: "Know before you go.",
        paragraphs: [
          "MediPulse is a real-time patient and hospital admin platform designed so patients can verify doctor availability, essential medicines, and vaccine doses before traveling to a clinic.",
          "Built across Sep – Dec 2026 with a React + TypeScript frontend and a Java 21 Spring Boot 3.3.4 backend, it pairs accessible multilingual UX with production resilience patterns.",
        ],
      },
      {
        label: "Patient experience",
        title: "Accessible across languages and devices.",
        paragraphs: [
          "The platform supports 10 South Asian languages with natural localization including Urdu RTL layout mirroring, alongside locale-aware Web Speech API voice search.",
        ],
        items: [
          "10 South Asian languages with Urdu RTL mirroring",
          "Web Speech API voice search and Leaflet.js map routing",
          "Prescription OCR, QR hub, and Emergency SOS dialer",
        ],
      },
      {
        label: "Backend architecture",
        title: "Resilient state, caching, and live updates.",
        paragraphs: [
          "Spring Boot coordinates relational updates with Flyway migrations, @Version optimistic locking, and transactional outbox notifications so live STOMP/WebSocket broadcasts stay consistent under concurrent hospital admin edits.",
          "Resilience4j circuit breakers and Caffeine caching protect availability reads during traffic spikes while JWT authentication secures administrative operations.",
        ],
      },
    ],
    tone: "paper",
  },
  {
    number: "02",
    slug: "deepscan",
    title: "DeepScan",
    category: "Full-Stack / Applied AI & Security",
    description:
      "A deepfake image and video detector combining a Node.js API gateway with a Python ML microservice.",
    secondaryDescription:
      "Accepts image and video uploads up to 50MB through a responsive dashboard, verifying media via Flask + Gunicorn analysis with JWT auth and MySQL 8.0 persistence.",
    technologies: ["HTML5 / CSS3 / JS", "Node.js", "Express", "Python", "Flask", "Gunicorn", "MySQL 8.0", "JWT / Bcrypt"],
    github: "https://github.com/raghu1poojary1-collab/deepfake-detector",
    githubLabel: "GitHub",
    caseStudy: "/projects/deepscan",
    visual: "deepscan",
    engineering: [
      "HTML/CSS/JS diagnostic dashboard with drag-and-drop 50MB media uploads",
      "Node.js + Express backend API orchestrating Multer uploads and Axios forwarding",
      "Python Flask + Gunicorn ML inference microservice for spatial and artifact checks",
      "JWT and Bcrypt authentication protecting user scan sessions",
      "MySQL 8.0 scan history persistence with resilient in-memory fallback",
    ],
    media: [
      {
        label: "Live Hospital Dashboard",
        src: "/projects/MediPulse/dashboard.jpg",
        alt: "MediPulse dashboard displaying real-time doctor, medicine, and facility availability",
        caption:
          "Patients verify doctor duty status, medicine stock, and facility updates before traveling.",
      },
      {
        label: "Regional Map Routing",
        src: "/projects/MediPulse/regional-map.jpg",
        alt: "MediPulse interactive Leaflet.js regional facility map",
        caption:
          "Leaflet.js map routing surfaces nearby clinics and health centers across semi-urban and rural regions.",
      },
      {
        label: "Predictive Analytics",
        src: "/projects/MediPulse/predictive-analytics.jpg",
        alt: "MediPulse hospital analytics and availability forecasting view",
        caption:
          "Hospital admins monitor availability demand, stock trends, and outbox notifications in real time.",
      },
    ],
    caseSections: [
      {
        label: "Overview",
        title: "Synthetic media detection pipeline.",
        paragraphs: [
          "DeepScan is a full-stack diagnostic application built in May 2026 to analyze uploaded images and videos for signs of generative AI manipulation.",
          "It decouples web orchestration from ML execution by routing Express API requests into a dedicated Python Flask + Gunicorn microservice.",
        ],
      },
      {
        label: "Architecture",
        title: "Three-tier upload, API, and ML service flow.",
        paragraphs: [
          "Users upload media assets up to 50MB via Multer-handled endpoints, authenticate with JWT and Bcrypt, and inspect returned confidence verdicts.",
          "Scan records persist to MySQL 8.0 and seamlessly degrade to an in-memory fallback mode when database connectivity is unavailable.",
        ],
        items: [
          "1 — Upload image or video up to 50MB in dashboard",
          "2 — Authenticate session with JWT and Bcrypt",
          "3 — Forward media payload via Express + Axios",
          "4 — Analyze spatial and GAN artifacts in Flask + Gunicorn",
          "5 — Persist verdict to MySQL 8.0 (or in-memory fallback)",
        ],
      },
    ],
    tone: "charcoal",
  },
  {
    number: "03",
    slug: "skillbridge",
    title: "SkillBridge",
    category: "Java Backend / Career Intelligence",
    description:
      "A career skill-gap and roadmap platform powered by Spring Boot and weighted role-skill scoring.",
    secondaryDescription:
      "Parses candidate resumes, evaluates proficiency against target engineering roles, and generates structured upskilling roadmaps backed by a normalized SQL schema.",
    technologies: ["Java", "Spring Boot", "Maven", "MySQL", "H2", "JUnit", "REST API"],
    github: "https://github.com/raghu1poojary1-collab/SkillBridge",
    githubLabel: "GitHub",
    caseStudy: "/projects/skillbridge",
    visual: "skillbridge",
    engineering: [
      "Authenticated Spring Boot + Maven career readiness application",
      "Resume parsing pipeline exposed through ResumeParserController",
      "Weighted role-skill gap scoring implemented in ScoringService",
      "Normalized relational SQL schema supporting H2 and MySQL",
      "Automated JUnit unit test coverage across core scoring logic",
    ],
    media: [
      {
        label: "Live Hospital Dashboard",
        src: "/projects/MediPulse/dashboard.jpg",
        alt: "MediPulse dashboard displaying real-time doctor, medicine, and facility availability",
        caption:
          "Patients verify doctor duty status, medicine stock, and facility updates before traveling.",
      },
      {
        label: "Regional Map Routing",
        src: "/projects/MediPulse/regional-map.jpg",
        alt: "MediPulse interactive Leaflet.js regional facility map",
        caption:
          "Leaflet.js map routing surfaces nearby clinics and health centers across semi-urban and rural regions.",
      },
      {
        label: "Predictive Analytics",
        src: "/projects/MediPulse/predictive-analytics.jpg",
        alt: "MediPulse hospital analytics and availability forecasting view",
        caption:
          "Hospital admins monitor availability demand, stock trends, and outbox notifications in real time.",
      },
    ],
    caseSections: [
      {
        label: "Overview",
        title: "Structured skill-gap analysis.",
        paragraphs: [
          "SkillBridge (Aug 2026) helps candidates benchmark their current technical skills against target industry roles and identify concrete learning priorities.",
          "Engineered with Java Spring Boot and Maven, the backend emphasizes clean service boundaries, normalized data modeling, and testable scoring rules.",
        ],
      },
      {
        label: "Core modules",
        title: "From resume upload to weighted score.",
        paragraphs: [
          "ResumeParserController extracts structured skill signals from uploaded resumes, feeding ScoringService to compute weighted compatibility scores and highlight missing competencies.",
        ],
        items: [
          "User authentication and role benchmark management",
          "ResumeParserController for automated skill extraction",
          "Weighted ScoringService with deterministic gap calculation",
          "Normalized H2 / MySQL schema and JUnit test suite",
        ],
      },
    ],
    tone: "paper",
  },
  {
    number: "04",
    slug: "sleepsense",
    title: "SleepSense",
    category: "Computer Vision / Browser AI",
    description:
      "A real-time browser drowsiness detector running 68-point facial landmark tracking client-side.",
    secondaryDescription:
      "Computes Eye Aspect Ratio (EAR) locally in the browser with multi-camera support, adjustable thresholds, and an instant Web Audio API fatigue alarm.",
    technologies: ["face-api.js", "JavaScript", "HTML5", "CSS3", "Web Audio API", "Vercel"],
    github: "https://github.com/raghu1poojary1-collab/sleep-detector",
    liveDemo: "https://sleep-detector-puce.vercel.app",
    githubLabel: "GitHub",
    caseStudy: "/projects/sleepsense",
    visual: "sleepsense",
    engineering: [
      "100% client-side inference with face-api.js TinyFaceDetector",
      "68-point facial landmark geometry for real-time Eye Aspect Ratio (EAR)",
      "Multi-camera device switching and live threshold calibration",
      "Synthesized Web Audio API alarm on sustained eye closure",
      "Zero-backend privacy-preserving deployment on Vercel",
    ],
    media: [
      {
        label: "Live Hospital Dashboard",
        src: "/projects/MediPulse/dashboard.jpg",
        alt: "MediPulse dashboard displaying real-time doctor, medicine, and facility availability",
        caption:
          "Patients verify doctor duty status, medicine stock, and facility updates before traveling.",
      },
      {
        label: "Regional Map Routing",
        src: "/projects/MediPulse/regional-map.jpg",
        alt: "MediPulse interactive Leaflet.js regional facility map",
        caption:
          "Leaflet.js map routing surfaces nearby clinics and health centers across semi-urban and rural regions.",
      },
      {
        label: "Predictive Analytics",
        src: "/projects/MediPulse/predictive-analytics.jpg",
        alt: "MediPulse hospital analytics and availability forecasting view",
        caption:
          "Hospital admins monitor availability demand, stock trends, and outbox notifications in real time.",
      },
    ],
    caseSections: [
      {
        label: "Overview",
        title: "Real-time fatigue detection without server latency.",
        paragraphs: [
          "SleepSense (Apr 2026) monitors driver or operator alertness directly inside the browser using webcam frames—keeping video data entirely on-device.",
          "By running TinyFaceDetector and 68-point facial landmark extraction in JavaScript, it avoids network round-trips and reacts immediately to prolonged eye closure.",
        ],
      },
      {
        label: "Vision & alerting",
        title: "Eye Aspect Ratio meets Web Audio.",
        paragraphs: [
          "For every detected frame, SleepSense calculates the Eye Aspect Ratio (EAR) across eye landmark coordinates and compares it against a user-adjustable sensitivity threshold.",
          "When sustained fatigue is detected, an immediate Web Audio API alarm triggers while supporting seamless multi-camera selection on desktop and mobile browsers.",
        ],
      },
    ],
    tone: "paper",
  },
  {
    number: "05",
    slug: "resume-analyzer",
    title: "Smart AI Resume Analyzer",
    category: "Python / Adapted AI Tooling",
    description:
      "An automated Python & Streamlit resume analysis platform powered by Google Gemini and NLP.",
    secondaryDescription:
      "Extracts structured text from PDF and DOCX resumes, benchmarks skills against target job roles, and generates actionable ATS and upskilling feedback.",
    technologies: ["Python", "Streamlit", "Google Gemini", "spaCy / NLTK", "scikit-learn", "SQLAlchemy", "Docker"],
    github: "https://github.com/raghu1poojary1-collab/Smart-AI-Resume-Analyzer-main",
    githubLabel: "GitHub",
    caseStudy: "/projects/resume-analyzer",
    visual: "resumeAnalyzer",
    engineering: [
      "PDF & DOCX text extraction via pdfminer.six, pdfplumber, and python-docx",
      "Multi-model AI evaluation integrating Google Gemini and structured scoring",
      "NLP skill extraction and role matching using spaCy, NLTK, and scikit-learn",
      "Interactive Streamlit analytics dashboard with Plotly visualizations",
      "SQLAlchemy persistence, feedback tracking, and Dockerized deployment",
    ],
    media: [],
    caseSections: [
      {
        label: "Overview",
        title: "Automated resume evaluation and career guidance.",
        paragraphs: [
          "Adapted and customized between Jul – Nov 2026, Smart AI Resume Analyzer turns raw PDF or DOCX resumes into structured role-readiness diagnostics.",
          "It combines classical NLP pipelines with Google Gemini inference inside a responsive Streamlit interface so candidates can inspect missing skills, formatting clarity, and role alignment.",
        ],
      },
      {
        label: "Pipeline & tooling",
        title: "From document parsing to AI recommendations.",
        paragraphs: [
          "Uploaded resumes pass through PDF/DOCX extractors, NLP tokenizers, and Gemini prompt evaluation to score relevance and recommend targeted improvements and job-role matches.",
        ],
        items: [
          "PDF and DOCX parsing with pdfminer.six, pypdf, and python-docx",
          "Role-based skill gap scoring and structured Gemini feedback",
          "Interactive dashboard built with Streamlit, Pandas, and Plotly",
          "SQLAlchemy database persistence and containerized Dockerfile setup",
        ],
      },
    ],
    tone: "charcoal",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectLinks(project: Project): ProjectLink[] {
  return [
    ...(project.liveDemo ? [{ label: "Live demo" as const, href: project.liveDemo }] : []),
    ...(project.download
      ? [{ label: "Download for Windows" as const, href: project.download }]
      : []),
    { label: project.githubLabel ?? "GitHub", href: project.github },
    { label: "Case study", href: project.caseStudy },
  ];
}
