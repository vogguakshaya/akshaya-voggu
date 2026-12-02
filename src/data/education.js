import { profile } from './profile';

/**
 * Academic background entries rendered in the vertical Education timeline.
 * The B.Tech CGPA automatically stays in sync with `profile.about.cgpa`.
 */
export const education = [
  {
    id: 'btech-aiml',
    institution: 'Sreenidhi Institute of Science and Technology (SNIST)',
    degree: 'B.TECH CSE (AI & ML)',
    duration: '2023 – 2027',
    location: 'Hyderabad, India',
    scoreLabel: `CGPA: ${profile.about.cgpa}`,
    description:
      'Focusing on fundamental computer science engineering paradigms integrated with core Artificial Intelligence and Machine Learning curricula.',
  },
  {
    id: 'intermediate-mpc',
    institution: 'SR JUNIOR COLLEGE',
    degree: 'MPC',
    duration: '2021 – 2023',
    scoreLabel: 'PERCENTAGE: 97.9%',
  },
];
