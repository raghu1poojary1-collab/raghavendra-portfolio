"use client";

import type { ComponentType } from "react";
import {
  BarChart3,
  Cloud,
  Container,
  Cpu,
  Database,
  Eye,
  FlaskConical,
  KeyRound,
  Layers,
  Package,
  Server,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Wind,
  Zap,
} from "lucide-react";
import { FaCss3Alt } from "react-icons/fa6";
import { TbApi } from "react-icons/tb";
import {
  SiAnthropic,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { skillGroups } from "@/data/skills";
import { Magnetic } from "@/components/motion/magnetic";
import { FadeIn } from "@/components/motion/fade-in";

const skillIcons: Record<string, ComponentType<{ className?: string }>> = {
  api: TbApi,
  aws: Cloud,
  chart: BarChart3,
  claude: SiAnthropic,
  cloud: Cloud,
  cpu: Cpu,
  css: FaCss3Alt,
  database: Database,
  docker: Container,
  express: Server,
  eye: Eye,
  flask: FlaskConical,
  gemini: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  html: SiHtml5,
  java: SiOpenjdk,
  javascript: SiJavascript,
  jwt: KeyRound,
  layers: Layers,
  nodejs: SiNodedotjs,
  package: Package,
  postgresql: SiPostgresql,
  python: SiPython,
  react: SiReact,
  shield: ShieldCheck,
  sparkles: Sparkles,
  springboot: Server,
  tailwind: Wind,
  test: TestTube2,
  typescript: SiTypescript,
  vercel: SiVercel,
  vite: Zap,
  zap: Zap,
};

function SkillContent({ skill, index }: { skill: (typeof skillGroups)[number]["skills"][number]; index: number }) {
  const Icon = skillIcons[skill.icon];
  return (
    <>
      <span className="skill-icon" aria-hidden="true">{Icon && <Icon />}</span>
      <span className="skill-copy"><strong>{skill.name}</strong></span>
      <span className="skill-sequence">{String(index + 1).padStart(2, "0")}</span>
    </>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-kicker light"><span>04</span><span>Skills / Tech</span></div>
      <FadeIn className="skills-heading">
        <p className="label">The working toolkit</p>
        <h2>TOOLS THAT<br />MOVE IDEAS.</h2>
        <p>No percentages. Just the technologies, architectures, and workflows behind shipped systems.</p>
      </FadeIn>

      <div className="skill-groups">
        {skillGroups.map((group, groupIndex) => (
          <FadeIn key={group.title} className="skill-group" delay={groupIndex * 0.04}>
            <div className="skill-group-head">
              <span>{String(groupIndex + 1).padStart(2, "0")}</span>
              <div><h3>{group.title}</h3><p>{group.description}</p></div>
            </div>
            <div className="skill-cloud">
              {group.skills.map((skill, skillIndex) => (
                <Magnetic key={skill.name} className="skill-item">
                  <div tabIndex={0}><SkillContent skill={skill} index={skillIndex} /></div>
                </Magnetic>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
