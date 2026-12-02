/**
 * Technical skills grouped into 6 engineering categories.
 * Icon keys map to official brand icons in `Skills.jsx`.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    icon: 'code',
    items: [
      { name: 'Python', iconKey: 'python', color: '#3776AB' },
      { name: 'Java', iconKey: 'java', color: '#F89820' },
      { name: 'C', iconKey: 'c', color: '#60A5FA' },
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: 'layout',
    items: [
      { name: 'React', iconKey: 'react', color: '#61DAFB' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4' },
      { name: 'HTML5', iconKey: 'html', color: '#E34F26' },
      { name: 'CSS3', iconKey: 'css', color: '#38BDF8' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    icon: 'server',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', color: '#339933' },
      { name: 'REST APIs', iconKey: 'api', color: '#38BDF8' },
      { name: 'Express.js', iconKey: 'express', color: '#E2E8F0' },
    ],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    icon: 'database',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248' },
      { name: 'SQL', iconKey: 'sql', color: '#60A5FA' },
    ],
  },
  {
    id: 'agentic-ai',
    title: 'AGENTIC AI',
    icon: 'bot',
    items: [
      { name: 'Salesforce Agentforce', iconKey: 'salesforce', color: '#00A1E0' },
      { name: 'n8n', iconKey: 'n8n', color: '#EA4B71' },
      { name: 'CrewAI', iconKey: 'crewai', color: '#F97316' },
      { name: 'Multi-Agent Systems', iconKey: 'multiAgent', color: '#A855F7' },
    ],
  },
  {
    id: 'tools-cloud',
    title: 'TOOLS AND CLOUD',
    icon: 'cloud',
    items: [
      { name: 'Git', iconKey: 'git', color: '#F05032' },
      { name: 'GitHub', iconKey: 'github', color: '#F8FAFC' },
      { name: 'Docker', iconKey: 'docker', color: '#2496ED' },
    ],
  },
];
