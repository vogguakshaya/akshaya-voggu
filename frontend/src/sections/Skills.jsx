import {
  Bot,
  CloudCog,
  Code2,
  Database,
  Globe,
  Layout,
  Network,
  Server,
  Terminal,
} from 'lucide-react';
import { FaCss3Alt, FaJava, FaSalesforce } from 'react-icons/fa';
import {
  SiC,
  SiCrewai,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { skillCategories } from '../data/skills';

const CATEGORY_ICONS = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  bot: Bot,
  cloud: CloudCog,
};

const SKILL_ICONS = {
  python: SiPython,
  java: FaJava,
  c: SiC,
  react: SiReact,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: FaCss3Alt,
  nodejs: SiNodedotjs,
  api: Globe,
  express: SiExpress,
  mongodb: SiMongodb,
  sql: SiMysql,
  salesforce: FaSalesforce,
  n8n: SiN8N,
  crewai: SiCrewai,
  multiAgent: Network,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
};

/**
 * Technical Skills section displaying 6 domain cards in a 3-column desktop grid.
 */
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technical Skills"
          subtitle="Core languages, web frameworks, agentic AI orchestration, and cloud engineering tools."
        />

        <div className="skills__grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <GlassCard
                key={category.id}
                delay={index * 0.06}
                className="skills__card"
              >
                <div className="skills__category-head">
                  <div className="skills__category-icon">
                    <CategoryIcon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="skills__category-title">{category.title}</h3>
                </div>

                <hr className="skills__divider" />

                <div className="skills__list">
                  {category.items.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.iconKey] || Terminal;
                    return (
                      <span key={skill.name} className="skill-pill">
                        <SkillIcon
                          size={16}
                          style={{ color: skill.color || 'var(--accent-cyan)', flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
