export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'AI/ML' | 'Software Dev' | 'IoT';
  githubUrl?: string;
  image?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  details?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon?: string;
}