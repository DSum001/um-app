import type { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: 'budget-management',
    title: 'Budget Management',
    description:
      'Full-stack budget tracking app with a NestJS REST API backend and a React/Vite frontend. Handles income, expenses, and reporting.',
    tags: ['NestJS', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    accent: 'purple',
    icon: '💰',
    links: { github: 'https://github.com/DSum001/budget-management' },
  },
  {
    id: 'se-test',
    title: 'SE Project',
    description:
      'Full-stack web application with a Go REST API backend and a React/TypeScript frontend. Uses SQLite for data persistence.',
    tags: ['Go', 'React', 'TypeScript', 'SQLite', 'Vite'],
    accent: 'cyan',
    icon: '🧪',
    links: { github: 'https://github.com/DSum001/SE-test' },
  },
  {
    id: 'sa-table',
    title: 'SA Table',
    description:
      'Data table management system built with Go backend and React frontend. Structured SQL schema with controller/service architecture.',
    tags: ['Go', 'React', 'TypeScript', 'SQLite'],
    accent: 'emerald',
    icon: '🗂️',
    links: { github: 'https://github.com/DSum001/sa-table' },
  },
];
