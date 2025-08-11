import type { Pagination } from '~/shared/types/pagination';

export interface ProjectAPIResponse {
  data: ProjectAPI[] | ProjectAPI;
  meta: Meta;
}

export interface ProjectAPI {
  id: number;
  documentId: string;
  title: string;
  description: string;
  url: string;
  date: Date;
  category: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
  image: {
    url: string;
  };
}

export interface Meta {
  pagination: Pagination;
}

export interface Project {
  id: string;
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
