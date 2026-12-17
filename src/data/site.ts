export const siteConfig = {
  name: "Raghavendra",
  title: "Raghavendra Poojary — Full-Stack, Cloud & AI Developer",
  description:
    "Full-stack, Cloud & AI developer portfolio of Raghavendra Poojary — building resilient web platforms, WebSocket backends, and applied AI systems.",
  location: "Bengaluru, India",
  sectionVisibility: {
    about: true,
    projects: true,
    skills: true,
    lab: true,
    recognition: true,
    contact: true,
  },
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Lab", href: "#lab" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;
