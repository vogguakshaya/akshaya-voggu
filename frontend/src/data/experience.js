/**
 * Leadership & Experience data: featured leadership role, verified event stats,
 * and internship experience.
 */
export const leadershipData = {
  badge: 'FEATURED LEADERSHIP',
  role: 'Student Coordinator',
  organization: 'AgentIQ Hackathon – SNIST, Hyderabad.',
  description:
    "Served as a technical leader, coordinating workshops, developer guidance, event execution and collaboration with partners for SNIST's hackathon.",
  responsibilities: [
    'Coordinated the full event.',
    'Managed team activities and scheduling.',
    'Collaborated with Salesforce Developer Group Hyderabad.',
    'Coordinated AI Agent development and workshops.',
    'Supported participants and mentors.',
  ],
  stats: [
    {
      id: 'duration',
      numericValue: 4,
      suffix: ' Days',
      label: 'AI EVENT DURATION',
      icon: 'calendar',
    },
    {
      id: 'participants',
      numericValue: 400,
      suffix: '+',
      label: 'PARTICIPANTS',
      icon: 'users',
    },
    {
      id: 'agents',
      numericValue: 115,
      suffix: '+',
      label: 'AI AGENTS BUILT',
      icon: 'bot',
    },
    {
      id: 'collab',
      textValue: 'Salesforce Collab',
      label: 'HYDERABAD DEVELOPER GROUP',
      icon: 'handshake',
    },
  ],
};

export const experiences = [
  {
    id: 'cognifyz-intern',
    role: 'Full Stack Development Intern',
    company: 'Cognifyz Technologies',
    period: 'August 2025 – September 2025',
    type: 'Internship',
    location: 'Remote',
    summary:
      'Developed full-stack web modules combining responsive React user interfaces with structured backend APIs and database integrations.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
];
