export type ProjectTag = 'Frontend' | 'Backend' | 'Fullstack' | 'Data engineering';
export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Data engineering'
  | 'Databases and cloud'
  | 'Machine learning'
  | 'DevOps and tools'
  | 'AI tools'
  | 'Languages';

export interface GalleryImage {
  src: string;
  width: number;
  height: number;
  alt: { en: string; sr: string };
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
  tags: ProjectTag[];
  githubUrl: string;
  frontendUrl?: string | null;
  backendUrl?: string | null;
  demoUrl?: string | null;
  featured: boolean;
  gallery?: GalleryImage[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface ExperienceBullet {
  text: string;
}

export interface Experience {
  company: string;
  role: string;
  industry: string;
  period: string;
  location: string;
  bullets: string[];
  current?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
