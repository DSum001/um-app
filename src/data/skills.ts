import type { SkillGroup } from '../types/skill';

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Tailwind CSS' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Flutter', note: 'learning' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'NestJS' },
      { name: 'Go' },
      { name: 'TypeScript' },
    ],
  },
  {
    category: 'Database',
    skills: [{ name: 'MongoDB' }, { name: 'SQLite' }],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Postman' },
    ],
  },
  {
    category: 'Programming Languages',
    skills: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Python' },
      { name: 'C' },
      { name: 'Java' },
    ],
  },
];
