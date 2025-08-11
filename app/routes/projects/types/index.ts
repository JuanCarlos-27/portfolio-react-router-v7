export interface ProjectAPIResponse {
  projects: Project[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  url: string;
  date: Date;
  category: string;
  featured: boolean;
}

export enum ProjectCategory {
  ALL = 'All',
  FULLSTACK = 'Fullstack',
  FRONTEND = 'Frontend',
}
