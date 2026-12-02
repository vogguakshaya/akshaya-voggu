/**
 * Core personal profile, navigation links, hero content, and About Me details.
 * Update `cgpa` or any field below to customize the portfolio without editing components.
 */
export const profile = {
  name: 'Voggu Akshaya',
  shortName: 'Akshaya',
  initials: 'VA',
  role: 'AI & ML Engineer',
  tagline:
    'Passionate about AI, Full Stack Development, Agentic AI Systems, and solving real-world challenges through technology.',
  availability: 'Open to AI & Software Engineering Roles',
  location: 'Hyderabad, India',
  email: 'vogguakshaya@example.com',
  phone: '+91 98765 43210',
  resumeUrl: '#contact',

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/vogguakshaya',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/akshaya-voggu-78298a2b9',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:vogguakshaya@example.com',
    },
  ],

  hero: {
    badge: 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
    greeting: 'Hi, I am',
    highlightName: 'Voggu Akshaya',
    subtitle: 'I am an AI & ML Engineer',
    description:
      'Passionate about AI, Full Stack Development, Agentic AI Systems, and solving real-world challenges through technology.',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Contact Me', href: '#contact' },
    socialIds: ['github', 'linkedin', 'email'],
    floatingTags: [
      { id: 'llm', label: 'LLM', position: 'top-left', accent: 'blue' },
      { id: 'rag', label: 'RAG', position: 'top-right', accent: 'purple' },
      { id: 'nextjs', label: 'NEXT.JS', position: 'mid-left', accent: 'indigo' },
      { id: 'pytorch', label: 'PYTORCH', position: 'mid-right', accent: 'blue' },
      { id: 'ai-agent', label: 'AI AGENT', position: 'bottom-right', accent: 'purple' },
    ],
  },

  about: {
    portrait: '/images/profile.jpg',
    cgpa: '9.00',
    heading: 'Building intelligent systems that solve real-world problems.',
    paragraphs: [
      'I am a B.Tech student specializing in Artificial Intelligence and Machine Learning at SNIST',
      'I enjoy building scalable systems, AI-powered applications, and leading technical communities. Combining my foundations in academic computer science with practical engineering environments.',
    ],
    stats: [
      {
        id: 'cgpa',
        useCgpa: true,
        value: '9.00',
        label: 'B.TECH CGPA',
      },
      {
        id: 'coordinator',
        value: 'SNIST',
        label: 'AGENTIQ STUDENT COORDINATOR',
      },
      {
        id: 'salesforce',
        value: 'Salesforce',
        label: 'AGENTFORCE SPECIALIST',
      },
    ],
    interestsTitle: 'CORE AREAS OF INTEREST',
    interests: [
      {
        id: 'agentic-ai',
        title: 'Agentic AI',
        description: 'Building self-operating pipelines and multi-agent systems.',
      },
      {
        id: 'llms',
        title: 'Large Language Models',
        description: 'Prompt optimization and semantic data processing.',
      },
      {
        id: 'fullstack',
        title: 'Full Stack Development',
        description: 'Creating modern web applications.',
      },
      {
        id: 'cyber-security',
        title: 'Cyber Security',
        description: 'Protecting digital systems and implementing secure protocols.',
      },
      {
        id: 'data-science',
        title: 'Data Science',
        description: 'Data analysis and predictive workflows.',
      },
    ],
  },

  navLinks: [
    { id: 'hero', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'about' },
    { id: 'education', label: 'Education', icon: 'education' },
    { id: 'skills', label: 'Skills', icon: 'skills' },
    { id: 'experience', label: 'Experience', icon: 'experience' },
    { id: 'projects', label: 'Projects', icon: 'projects' },
    { id: 'contact', label: 'Contact', icon: 'contact' },
  ],
};
