export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools'
  | 'Programming Languages';

export interface Skill {
  name: string;
  note?: string;
}

export interface SkillGroup {
  category: SkillCategory;
  skills: Skill[];
}
