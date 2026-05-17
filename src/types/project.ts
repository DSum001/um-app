export type ProjectAccent = 'purple' | 'cyan' | 'emerald';

export interface ProjectLink {
  github?: string;
  live?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: ProjectAccent;
  icon: string;
  links: ProjectLink;
}
