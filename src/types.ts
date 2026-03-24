export type View = 'industry' | 'projects';

export interface Company {
  id: string;
  name: string;
  description: string;
  techTags: string[];
  iconSrc: string;
  defaultPosition: { x: number; y: number };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techTags: string[];
  iconSrc: string;
  defaultPosition: { x: number; y: number };
  repoUrl?: string;
}

export interface ModalContent {
  kind: 'company';
  data: Company;
}
